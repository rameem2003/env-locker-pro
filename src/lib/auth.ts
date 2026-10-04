import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "@/lib/prisma"; // your prisma client instance
import { generateSlug } from "./createTeam";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },

  user: {
    additionalFields: {
      plan: {
        planType: "string",
      },
    },
  },

  databaseHooks: {
    user: {
      create: {
        after: async (user) => {
          // prisma transaction to ensure atomicity
          await prisma.$transaction(async (tx) => {
            // check if the user already has a team, if not create a default team for them
            const existingTeam = await tx.team.findMany({
              where: {
                team_owner: user.id,
              },
            });

            // If the user doesn't have a team, create a default team for them
            if (existingTeam.length === 0) {
              // Create a default team for the user
              const team = await tx.team.create({
                data: {
                  name: user.name || "My Team",
                  slug: generateSlug(user.name || "My Team"),
                  team_owner: user.id,
                },
              });

              // create a default team member for the user
              await tx.teamMember.create({
                data: {
                  user_id: user.id,
                  team_id: team.id,
                  role: "OWNER",
                },
              });

              // set default price plan for the new user (FREE plan)
              await tx.pricePlan.create({
                data: {
                  userId: user.id,
                  planType: "FREE",
                },
              });
            }
          });
        },
      },
    },
  },
});
