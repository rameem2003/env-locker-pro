import { Separator } from "@/components/ui/separator";
import React from "react";
import TeamNameEdit from "./_features/TeamNameEdit";
import TeamMembers from "./_features/TeamMembers";
import { checkTeamIsValid } from "@/app/_actions/team.action";

const Settingspage = async ({
  params,
}: {
  params: Promise<{ team: string }>;
}) => {
  let data = await params;
  // console.log("Team", data.team);
  let valid = await checkTeamIsValid(data.team);
  return (
    <main className=" py-3 px-6">
      <section className=" flex items-start justify-between">
        <div>
          <h2 className=" font-heading text-2xl">Team Settings</h2>
          <h3 className=" font-medium text-sm text-gray-400">
            Manage team settings and project configurations
          </h3>
        </div>
      </section>

      <Separator className=" bg-gray-200 h-px my-4" />

      <TeamNameEdit teamName={valid.name} />
      <TeamMembers teamSlug={data.team} />
    </main>
  );
};

export default Settingspage;
