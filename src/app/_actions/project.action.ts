"use server";

import { auth } from "@/lib/auth";
import { generateSlug } from "@/lib/createTeam";
import prisma from "@/lib/prisma";
import { success } from "better-auth";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { checkSubscription } from "./subscription.action";
import { pricePlans } from "@/lib/price-plan";

interface state {
  success: boolean;
  message: string;
}

export const checkUserProjectPlanSubscription = async (team: string) => {
  // check the subscription plan of the user
  let plan = await checkSubscription();

  if (plan?.planType == "FREE") {
    // extract the total limit of teams from the plan
    const planData = pricePlans.find((d) => d.planType === plan.planType);

    // find the total number of projects the user has
    let projects = await getAllProjects(team);

    if (projects.length >= planData?.freeProject!) {
      redirect(`/upgrade?reason=project-limit-reached`);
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
      redirect(`/upgrade?reason=subscription-expired`);
    }

    if (expiryDate && currentDate > expiryDate) {
      redirect(`/upgrade?reason=subscription-expired`);
    }
  }

  return {
    success: true,
    plan: plan?.planType || "FREE",
  };
};

export const createProject = async (
  team: string,
  prevState: null | undefined,
  formData: FormData,
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  let status = await checkUserProjectPlanSubscription(team);

  // console.log({
  //   name: formData.get("name"),
  //   team: team,
  // });

  // return;

  // find the team that the user is a member of
  let validTeam = await prisma.team.findUnique({
    where: {
      slug: team,
    },
  });

  if (!validTeam) {
    // throw new Error("Invalid Team");
    redirect("/");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    // throw new Error("Unauthorised Accress");
    redirect("/");
  }

  let rawName = formData.get("name") as string;
  let description = formData.get("description") as string;
  if (!rawName || rawName.trim() === "") {
    throw new Error("Project name is required");
  }

  let slug = generateSlug(rawName);

  if (status.plan === "FREE") {
    await prisma.project.create({
      data: {
        name: rawName,
        slug,
        description: description || "",
        team_id: validTeam.id,
      },
    });
  } else if (status.plan === "PRO") {
    await prisma.project.create({
      data: {
        name: rawName,
        slug,
        description: description || "",
        team_id: validTeam.id,
        defaultPlan: "PRO",
      },
    });
  }

  revalidatePath(`/${team}`);
  redirect(`/${team}`);

  return null;
};

export const getAllProjects = async (team: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  // console.log({
  //   name: formData.get("name"),
  //   team: team,
  // });

  // return;

  // find the team that the user is a member of
  let validTeam = await prisma.team.findUnique({
    where: {
      slug: team,
    },
  });

  // console.log("valid team", validTeam);
  if (!validTeam) {
    redirect("/");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  // console.log("valid user", validUser);

  if (!validUser) {
    // throw new Error("Unauthorised Accress");
    redirect("/");
  }

  // get all projects
  const data = await prisma.project.findMany({
    where: {
      team_id: validTeam.id,
    },
  });

  return data;
};

export const getProject = async (team: string, project: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  // find the team is valid and the user is a member of the team
  let validTeam = await prisma.team.findUnique({
    where: {
      slug: team,
    },
  });

  if (!validTeam) {
    redirect("/");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    redirect("/");
  }

  // find the project
  let validProject = await prisma.project.findFirst({
    where: {
      team_id: validTeam.id,
      slug: project,
    },
    include: {
      env_store: true,
    },
  });

  if (!validProject) {
    redirect(`/${team}`);
  }

  return validProject;
};

export const updateProject = async (
  metaData: {
    team: string;
    project: string;
  },
  prevState: null | state,
  formData: FormData,
) => {
  console.log("test update");
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  // find the team is valid and the user is a member of the team
  let validTeam = await prisma.team.findUnique({
    where: {
      slug: metaData.team,
    },
  });

  if (!validTeam) {
    redirect("/");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    return {
      success: false,
      message: "You are not a member of this team",
    };
  }

  // find the project
  let validProject = await prisma.project.findFirst({
    where: {
      team_id: validTeam.id,
      slug: metaData.project,
    },
  });

  if (!validProject) {
    return {
      success: false,
      message: "Project not found",
    };
  }

  // update the project
  let rawName = formData.get("project-name") as string;
  let description = formData.get("project-description") as string;
  if (!rawName || rawName.trim() === "") {
    return {
      success: false,
      message: "Project name is required",
    };
  }

  await prisma.project.update({
    where: {
      id: validProject.id,
    },
    data: {
      name: rawName,
      description: description || "",
    },
  });

  revalidatePath(`/${metaData.team}/${metaData.project}`);
  redirect(`/${metaData.team}/${metaData.project}?tab=project-updated-success`);
};

export const deleteProject = async (team: string, project: string) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  // find the team is valid and the user is a member of the team
  let validTeam = await prisma.team.findUnique({
    where: {
      slug: team,
    },
  });

  if (!validTeam) {
    redirect("/");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    return {
      success: false,
      message: "You are not a member of this team",
    };
  }

  // find the project
  let validProject = await prisma.project.findFirst({
    where: {
      team_id: validTeam.id,
      slug: project,
    },
  });

  if (!validProject) {
    return {
      success: false,
      message: "Project not found",
    };
  }

  // delete the project
  await prisma.project.delete({
    where: {
      id: validProject.id,
    },
  });

  revalidatePath(`/${team}`);
  redirect(`/${team}?tab=project-deleted-success`);
};

export const saveEnvVariables = async (
  metaData: {
    team: string;
    project: string;
    envMode: "DEV" | "PREVIEW" | "PRODUCTION";
  },
  prevState: null | undefined,
  formData: FormData,
) => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  // find the team is valid and the user is a member of the team
  let validTeam = await prisma.team.findUnique({
    where: {
      slug: metaData.team,
    },
  });

  if (!validTeam) {
    redirect("/");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    redirect("/");
  }

  // find the project
  let validProject = await prisma.project.findFirst({
    where: {
      team_id: validTeam.id,
      slug: metaData.project,
    },
    include: {
      env_store: true,
    },
  });

  if (!validProject) {
    redirect(`/${metaData.team}`);
  }

  // save the env variables
  const envText = formData.get("env") as string;

  console.log({
    envText,
    projectId: validProject.id,
    mode: metaData.envMode,
  });

  // check if the env variables already exist for the project and mode
  let existingEnv = validProject.env_store.find(
    (env) => env.mode === metaData.envMode,
  );

  if (existingEnv) {
    await prisma.eNVStore.update({
      where: {
        id: existingEnv.id,
      },
      data: {
        value: envText,
      },
    });
  } else {
    await prisma.eNVStore.create({
      data: {
        value: envText,
        project_id: validProject.id,
        mode: metaData.envMode,
      },
    });
  }

  revalidatePath(`/${metaData.team}/${metaData.project}`);
  redirect(`/${metaData.team}/${metaData.project}?tab=env-saved`);

  // return null;
};

export const updateEnvVariables = async (
  team: string,
  project: string,
  envMode: "DEV" | "PREVIEW" | "PRODUCTION",
  envText: string,
) => {
  console.log("test");
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/access");
  }

  const user = session.user;

  // find the team is valid and the user is a member of the team
  let validTeam = await prisma.team.findUnique({
    where: {
      slug: team,
    },
  });

  if (!validTeam) {
    redirect("/");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    redirect("/");
  }

  // find the project
  let validProject = await prisma.project.findFirst({
    where: {
      team_id: validTeam.id,
      slug: project,
    },
    include: {
      env_store: true,
    },
  });

  if (!validProject) {
    redirect(`/${team}`);
  }

  // update the env variables
  let existingEnv = validProject.env_store.find((env) => env.mode === envMode);

  if (existingEnv) {
    await prisma.eNVStore.update({
      where: {
        id: existingEnv.id,
      },
      data: {
        value: envText,
      },
    });
  } else {
    await prisma.eNVStore.create({
      data: {
        value: envText,
        project_id: validProject.id,
        mode: envMode,
      },
    });
  }

  revalidatePath(`/${team}/${project}`);
  // redirect(`/${team}/${project}`);
};
