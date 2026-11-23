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
import { decryptData, encryptData } from "@/lib/encryption";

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
      redirect(`/console/upgrade?reason=project-limit-reached`);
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
    redirect("/console");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    // throw new Error("Unauthorised Accress");
    redirect("/console");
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

  revalidatePath(`/console/${team}`);
  redirect(`/console/${team}`);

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
    redirect("/console");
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
    redirect("/console");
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
    redirect("/console");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    redirect("/console");
  }

  // find the project
  let validProject = await prisma.project.findFirst({
    where: {
      team_id: validTeam.id,
      slug: project,
    },
    include: {
      env_store: true,
      team: true,
    },
  });

  if (!validProject) {
    redirect(`/console/${team}`);
  }

  // console.log(validProject);

  // decrypt the env variables before returning
  /**
   * {
     id: 'd7e41d52-c48b-4788-b134-bbeebf9a6a1f',
     slug: 'test-810005',
     name: 'test',
     description: '',
     createdAt: 2026-11-15T13:09:21.282Z,
     updatedAt: 2026-11-15T13:09:21.282Z,
     team_id: '88f8bf13-9cff-4af1-b1c5-0a61c13493b4',
     defaultPlan: 'FREE',
     env_store: [
       {
         id: '6931c4f5-bdda-42d4-b10d-2f9dbf2df4a0',
         value: '{"version":1,"iv":"218268221326dd13df8629d7","authTag":"66ef55129eece445fc64f8ae391e65a0","encryptedData":"efef170a3a64b21510724a51457b43ece6b3fbdce951c99b718852122c943596cf03cdac2870a3435cf767ecb69a26294bca239e8c535442a01e6468664bcc8518ae13c2f68abb0103c03a8d8ae3008619ee179491c287884ecc5ff9235e93e0e93e5b35eda07e99274103ea209d7afeeebe166228dff0daaaf578132b19bc66c6fa9f4ace9a50c67e615775be541857ad2d7d7cf050b09389cfdf3d3844217b68963464d332aaaca8e529e98db8233169d18f13b3409bcddfb109ca92222d0973aa2a6c524b6603523cd80bf8017369c55840a5d53d26f2103d7c3baac1c1396ab12a2cd99a3d90dec6c4500d7ba40a4488edcb4231a21a67f12bfea33b2b66256fb2e7bf923f10cfe84ba97a04fee592e3a6df8011cf853a5ccd5b07ca0cea0e3fdf5a2ab0538078efd3b4aaa10a4f075561f21069"}',
         project_id: 'd7e41d52-c48b-4788-b134-bbeebf9a6a1f',
         mode: 'DEV',
         createdAt: 2026-11-15T13:34:26.639Z,
         updatedAt: 2026-11-15T13:41:39.196Z
       }
     ]
   }
   */

  /**
   * retun the data like this
   * {
     id: 'd7e41d52-c48b-4788-b134-bbeebf9a6a1f',
     slug: 'test-810005',
     name: 'test',
     description: '',
     createdAt: 2026-11-15T13:09:21.282Z,
     updatedAt: 2026-11-15T13:09:21.282Z,
     team_id: '88f8bf13-9cff-4af1-b1c5-0a61c13493b4',
     defaultPlan: 'FREE',
     env_store: [
       {
         id: '6931c4f5-bdda-42d4-b10d-2f9dbf2df4a0',
         value: '{"version":1,"iv":"218268221326dd13df8629d7","authTag":"66ef55129eece445fc64f8ae391e65a0","encryptedData":"efef170a3a64b21510724a51457b43ece6b3fbdce951c99b718852122c943596cf03cdac2870a3435cf767ecb69a26294bca239e8c535442a01e6468664bcc8518ae13c2f68abb0103c03a8d8ae3008619ee179491c287884ecc5ff9235e93e0e93e5b35eda07e99274103ea209d7afeeebe166228dff0daaaf578132b19bc66c6fa9f4ace9a50c67e615775be541857ad2d7d7cf050b09389cfdf3d3844217b68963464d332aaaca8e529e98db8233169d18f13b3409bcddfb109ca92222d0973aa2a6c524b6603523cd80bf8017369c55840a5d53d26f2103d7c3baac1c1396ab12a2cd99a3d90dec6c4500d7ba40a4488edcb4231a21a67f12bfea33b2b66256fb2e7bf923f10cfe84ba97a04fee592e3a6df8011cf853a5ccd5b07ca0cea0e3fdf5a2ab0538078efd3b4aaa10a4f075561f21069"}',
         project_id: 'd7e41d52-c48b-4788-b134-bbeebf9a6a1f',
         mode: 'DEV',
         createdAt: 2026-11-15T13:34:26.639Z,
         updatedAt: 2026-11-15T13:41:39.196Z
       }
     ]
   }
   */

  let decryptedEnvStore = validProject.env_store.map((env) => {
    let decryptedValue = decryptData(env.value);
    return {
      ...env,
      value: decryptedValue,
    };
  });

  return {
    ...validProject,
    env_store: decryptedEnvStore,
  };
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
    redirect("/console");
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

  revalidatePath(`/console/${metaData.team}/${metaData.project}`);
  redirect(
    `/console/${metaData.team}/${metaData.project}?tab=project-updated-success`,
  );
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
    redirect("/console");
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

  revalidatePath(`/console/${team}`);
  redirect(`/console/${team}?tab=project-deleted-success`);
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
    redirect("/console");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    redirect("/console");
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
    redirect(`/console/${metaData.team}`);
  }

  // save the env variables
  const envText = formData.get("env") as string;

  console.log({
    envText,
    projectId: validProject.id,
    mode: metaData.envMode,
  });

  // encrypt the env
  let encryptedText = encryptData(envText);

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
        value: encryptedText,
      },
    });
  } else {
    await prisma.eNVStore.create({
      data: {
        value: encryptedText,
        project_id: validProject.id,
        mode: metaData.envMode,
      },
    });
  }

  revalidatePath(`/console/${metaData.team}/${metaData.project}`);
  redirect(`/console/${metaData.team}/${metaData.project}?tab=env-saved`);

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
    redirect("/console");
  }

  let validUser = await prisma.teamMember.findFirst({
    where: {
      team_id: validTeam.id,
      user_id: user.id,
    },
  });

  if (!validUser) {
    redirect("/console");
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
    redirect(`/console/${team}`);
  }

  // update the env variables
  let existingEnv = validProject.env_store.find((env) => env.mode === envMode);

  // encrypt the env
  let encryptedText = encryptData(envText);

  if (existingEnv) {
    await prisma.eNVStore.update({
      where: {
        id: existingEnv.id,
      },
      data: {
        value: encryptedText,
      },
    });
  } else {
    await prisma.eNVStore.create({
      data: {
        value: encryptedText,
        project_id: validProject.id,
        mode: envMode,
      },
    });
  }

  revalidatePath(`/console/${team}/${project}`);
  // redirect(`/${team}/${project}`);
};
