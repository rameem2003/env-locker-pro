"use server";

import { auth } from "@/lib/auth";
import { generateSlug } from "@/lib/createTeam";
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkSubscription } from "./subscription.action";
import { pricePlans } from "@/lib/price-plan";

interface state {
  success: boolean;
  message: string;
}

export const checkTeamsMembershipSubscription = async (teamSlug: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // find the team and check the user is the owner of the team or not
  const validTeam = await prisma.team.findFirst({
    where: {
      slug: teamSlug,
      team_owner: userId,
    },
  });

  if (!validTeam) {
    redirect("/console");
  }

  // check the subscription plan of the user
  let plan = await checkSubscription();

  if (plan?.planType == "FREE") {
    // extract the total limit of teams from the plan
    const planData = pricePlans.find((d) => d.planType === plan.planType);

    // find the total number of teams the user has
    let members = await teamMemberList(teamSlug);

    if (members.length >= planData?.memberLimit!) {
      redirect("/console/upgrade?reason=members-limit-reached");
    } else {
      return {
        success: true,
        plan: plan?.planType || "FREE",
      };
    }
  }

  if (plan?.planType === "PRO") {
    // check the expiry date crossed or not
    const currentDate = new Date();
    const expiryDate = plan?.expiredAt;

    // just console it the current date and expiry date
    console.log({
      currentDate,
      expiryDate,
    });

    if (!expiryDate) {
      redirect(`/console/upgrade?reason=subscription-expired`);
    }

    if (expiryDate && currentDate > expiryDate) {
      redirect(`/console/upgrade?reason=subscription-expired`);
    }
  }

  return {
    success: true,
    plan: plan?.planType || "FREE",
  };
};

export const checkUserTeamPlanSubscription = async () => {
  // check the subscription plan of the user
  let plan = await checkSubscription();

  if (plan?.planType == "FREE") {
    // extract the total limit of teams from the plan
    const planData = pricePlans.find((d) => d.planType === plan.planType);

    // find the total number of teams the user has
    let teams = await userTeams();

    if (teams.length >= planData?.freeTeam!) {
      redirect("/console/upgrade?reason=team-limit-reached");
    } else {
      return {
        success: true,
        plan: plan?.planType || "FREE",
      };
    }
  }

  if (plan?.planType === "PRO") {
    // check the expiry date crossed or not
    const currentDate = new Date();
    const expiryDate = plan?.expiredAt;

    // just console it the current date and expiry date
    console.log({
      currentDate,
      expiryDate,
    });

    if (!expiryDate) {
      redirect(`/console/upgrade?reason=subscription-expired`);
    }

    if (expiryDate && currentDate > expiryDate) {
      redirect(`/console/upgrade?reason=subscription-expired`);
    }
  }

  return {
    success: true,
    plan: plan?.planType || "FREE",
  };
};

export const goToDashboardDefaultTeam = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  const defaultTeam = await prisma.team.findFirst({
    where: {
      team_owner: userId,
    },
  });

  redirect(`/console/${defaultTeam?.slug}`);
};

export const userTeams = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  let data = await prisma.team.findMany({
    where: {
      team_owner: userId,
    },
  });
  // console.log(data);

  return data;
};

export const othersTeamsList = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // find teams where the user is owner
  const ownedTeams = await prisma.team.findMany({
    where: {
      team_owner: userId,
    },
  });

  // find teams where the user is a member but not the owner
  const memberTeams = await prisma.teamMember.findMany({
    where: {
      user_id: userId,
    },
    include: {
      Team: true,
    },
  });

  // filter out the teams where the user is the owner
  const otherTeams = memberTeams.filter(
    (member) => !ownedTeams.some((team) => team.id === member.team_id),
  );

  return otherTeams.map((member) => member.Team);
};

export const teamMemberList = async (teamSlug: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // find the team
  const validTeam = await prisma.team.findFirst({
    where: {
      slug: teamSlug,
    },
  });

  if (!validTeam) {
    redirect("/console");
  }

  // list of team members and list the logged in member to first position
  const teamMembers = await prisma.teamMember.findMany({
    where: {
      team_id: validTeam.id,
    },

    include: {
      User: true,
    },
  });

  let sortedTeamMembers = teamMembers.sort((a, b) => {
    if (a.user_id === userId) return -1;
    if (b.user_id === userId) return 1;
    return 0;
  });

  return sortedTeamMembers;
};

export const addNewMemberToTeam = async (
  teamSlug: string,
  prev: null | state,
  formData: FormData,
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // find the team
  const validTeam = await prisma.team.findFirst({
    where: {
      slug: teamSlug,
    },
  });

  if (!validTeam) {
    redirect("/console");
  }

  // check if the user is on the team as team member
  const teamMember = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: userId,
    },
  });

  if (!teamMember) {
    redirect("/console");
  }

  const email = formData.get("member-email");

  if (!email || typeof email !== "string") {
    return {
      success: false,
      message: "Email is required",
    };
  }

  // find the user by email
  const newMember = await prisma.user.findFirst({
    where: {
      email: email,
    },
  });

  if (!newMember) {
    return {
      success: false,
      message: "User not found",
    };
  }

  // check if the user is already a member of the team
  const existingMember = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: newMember.id,
    },
  });

  if (existingMember) {
    return {
      success: false,
      message: "User is already a member of the team",
    };
  }

  // add the new member to the team
  await prisma.teamMember.create({
    data: {
      user_id: newMember.id,
      team_id: validTeam.id,
      role: "MEMBER",
    },
  });

  revalidatePath(`/console/${teamSlug}/settings`);
  redirect(`/console/${teamSlug}/settings?tab=member-added-success`);
};

export const removeMemberFromTeam = async (
  teamSlug: string,
  memberId: string,
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // find the team
  const validTeam = await prisma.team.findFirst({
    where: {
      slug: teamSlug,
    },
  });

  if (!validTeam) {
    redirect("/");
  }

  // check if the member is on the team as team member
  const teamMember = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: memberId,
    },
  });

  if (!teamMember) {
    return {
      success: false,
      message: "Member not found",
    };
  }

  // check if the user is the owner of the team if. it is no one can remove the owner from the team
  if (validTeam.team_owner === memberId) {
    return {
      success: false,
      message: "You cannot remove the team owner from the team",
    };
  }

  // remove the member from the team
  await prisma.teamMember.delete({
    where: {
      id: teamMember.id,
    },
  });

  revalidatePath(`/console/${teamSlug}/settings`);
  redirect(`/console/${teamSlug}/settings?tab=member-removed-success`);
};

export const createTeam = async (prev: null, formData: FormData) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;
  const name = formData.get("name");

  // check the subscription plan of the user
  let status = await checkUserTeamPlanSubscription();

  if (!name || typeof name !== "string") {
    throw new Error("Team name is required");
  }

  // console.log("Team name:", name);

  // create slug from the team name
  const slug = generateSlug(name);

  if (status.plan === "FREE") {
    const team = await prisma.team.create({
      data: {
        name: name || "My Team",
        slug: slug,
        team_owner: user.id,
      },
    });

    // create team member
    const member = await prisma.teamMember.create({
      data: {
        user_id: user.id,
        team_id: team.id,
        role: "OWNER",
      },
    });
  } else if (status.plan === "PRO") {
    const team = await prisma.team.create({
      data: {
        name: name || "My Team",
        slug: slug,
        team_owner: user.id,
        defaultPlan: "PRO",
      },
    });

    // create team member
    const member = await prisma.teamMember.create({
      data: {
        user_id: user.id,
        team_id: team.id,
        role: "OWNER",
      },
    });
  }

  // Create a new team for the user

  // revalidate the team page to reflect the new team
  revalidatePath(`/console/${slug}`);
  // Redirect to the new team's dashboard
  redirect(`/console/${slug}`);
};

export const checkTeamIsValid = async (teamSlug: string) => {
  console.log("Checking Team is valid");
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // find the team
  const validTeam = await prisma.team.findFirst({
    where: {
      slug: teamSlug,
    },
  });

  if (!validTeam) {
    redirect("/console");
  }

  const team = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: userId,
    },
  });

  if (!team) {
    redirect("/console");
  }

  return validTeam;
};

export const updateTeamName = async (
  teamSlug: string,
  prevState: null | state,
  formData: FormData,
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  let userId = session.user.id;

  // find the valid team
  let validTeam = await prisma.team.findFirst({
    where: {
      slug: teamSlug,
    },
  });

  if (!validTeam) {
    redirect("/console");
  }

  // check if the user is the owner of the team
  if (validTeam.team_owner !== userId) {
    redirect("/console");
  }

  const newName = formData.get("name");

  if (!newName || typeof newName !== "string") {
    // throw new Error("Team name is required");
    //
    return {
      success: false,
      message: "Team name is required",
    };
  }

  // update the team name
  await prisma.team.update({
    where: {
      id: validTeam.id,
    },
    data: {
      name: newName,
    },
  });

  // return {
  //   success: true,
  //   message: "Team name updated successfully",
  // };

  revalidatePath(`/console/${teamSlug}/settings`);
  // redirect(`/${teamSlug}/settings?updated=success`);
  redirect(`/console/${teamSlug}/settings?tab=team-name-updated`);
};
