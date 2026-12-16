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
import CurrentPlan from "./current-plan";
import { checkSubscription } from "@/app/_actions/subscription.action";
import InstallPWA from "./install-pwa";

export async function AppSidebar({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const teamsDataPromise = userTeams();
  const othersTeamsPromise = othersTeamsList();

  // subscription status
  let subscription = await checkSubscription();
  // console.log(subscription);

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
        <InstallPWA />
        <NavUser subscriptionStatus={subscription} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
