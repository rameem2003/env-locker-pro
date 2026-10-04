import * as React from "react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { othersTeamsList, userTeams } from "@/app/_actions/team.action";

export async function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const teamsDataPromise = userTeams();
  const othersTeamsPromise = othersTeamsList();

  // console.log("others team", othersTeams);
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <TeamSwitcher
          teams={teamsDataPromise}
          othersTeamPromise={othersTeamsPromise}
        />
      </SidebarHeader>
      <SidebarContent>
        {/* <NavMain items={data.navMain} /> */}
        <NavProjects />
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
