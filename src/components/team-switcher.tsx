"use client";

import * as React from "react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { ChevronsUpDownIcon, PlusIcon } from "lucide-react";
import { TeamType } from "@/lib/types";
import { redirect, useParams } from "next/navigation";

import { Skeleton } from "./ui/skeleton";
import NewTeamModal from "@/app/console/(dashboard)/[team]/_features/NewTeamModal";

const TeamLoadingSkeleton = () => {
  return (
    <div className="flex items-center gap-4">
      <Skeleton className="h-12 w-12" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-62.5" />
        <Skeleton className="h-4 w-50" />
      </div>
    </div>
  );
};

export function TeamSwitcher({
  teams,
  othersTeamPromise,
}: {
  teams: Promise<TeamType[]>;
  othersTeamPromise: Promise<TeamType[]>;
}) {
  const [open, setOpen] = React.useState(false);
  // get the url params
  const params = useParams();
  // console.log(params);

  const { isMobile } = useSidebar();
  const teamData = React.use(teams);
  const othersTeamData = React.use(othersTeamPromise);

  let allTeams = [...teamData, ...othersTeamData];

  let activeTeam = allTeams.find((team) => team.slug === params.team);

  const teamRedirect = (slug: string) => {
    redirect(`/console/${slug}`);
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <React.Suspense fallback={<TeamLoadingSkeleton />}>
            <DropdownMenuTrigger
              render={
                <SidebarMenuButton
                  size="lg"
                  className="data-open:bg-sidebar-accent data-open:text-sidebar-accent-foreground"
                />
              }
            >
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-orange-500 text-sidebar-primary-foreground">
                {activeTeam?.name.charAt(0).toUpperCase()}
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{activeTeam?.name}</span>
                <span className="truncate text-xs">{activeTeam?.slug}</span>
              </div>
              <ChevronsUpDownIcon className="ml-auto" />
            </DropdownMenuTrigger>
          </React.Suspense>
          <DropdownMenuContent
            className="w-fit"
            align="start"
            side={isMobile ? "bottom" : "right"}
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                My Teams
              </DropdownMenuLabel>
              {teamData.map((team, index) => (
                <DropdownMenuItem
                  key={team.name}
                  onClick={() => teamRedirect(team.slug)}
                  className="gap-2 p-2"
                >
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    {team.name.charAt(0).toUpperCase()}
                  </div>
                  {team.name}
                  {/* <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut> */}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-xs text-muted-foreground">
                Other's Teams
              </DropdownMenuLabel>
              {othersTeamData.length == 0 && (
                <DropdownMenuItem className="gap-2 p-2 cursor-auto hover:bg-background">
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    <span className="text-xs">-</span>
                  </div>
                  No other teams
                </DropdownMenuItem>
              )}
              {othersTeamData.map((team, index) => (
                <DropdownMenuItem
                  key={team.name}
                  onClick={() => teamRedirect(team.slug)}
                  className="gap-2 p-2"
                >
                  <div className="flex size-6 items-center justify-center rounded-md border">
                    {team.name.charAt(0).toUpperCase()}
                  </div>
                  {team.name}
                  {/* <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut> */}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                onClick={() => setOpen(true)}
                className="gap-2 p-2"
              >
                <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                  <PlusIcon className="size-4" />
                </div>
                <div className="font-medium text-muted-foreground">
                  Add team
                </div>
              </DropdownMenuItem>

              {/* <NewTeamSheet /> */}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
      <NewTeamModal open={open} setOpen={setOpen} />
    </SidebarMenu>
  );
}
