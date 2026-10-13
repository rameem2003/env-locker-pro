"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { authClient } from "@/lib/auth-client";
import {
  ChevronsUpDownIcon,
  SparklesIcon,
  LogOutIcon,
  Check,
} from "lucide-react";
import { redirect } from "next/navigation";
import { Badge } from "./ui/badge";

export function NavUser() {
  const { isMobile } = useSidebar();

  const { data } = authClient.useSession();

  const handleLogout = async () => {
    await authClient.signOut();
    redirect("/access");
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" className="aria-expanded:bg-muted" />
            }
          >
            <Avatar className="relative">
              <AvatarImage src={data?.user?.name} alt={data?.user.name} />
              <AvatarFallback>{data?.user.name.charAt(0)}</AvatarFallback>
              <Badge className="w-[10px] h-[10px] bg-green-600 rounded-full absolute bottom-0 right-0 ring-1 ring-green-400">
                <Check />
              </Badge>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{data?.user.name}</span>
              <span className="truncate text-xs">{data?.user.email}</span>
            </div>
            <ChevronsUpDownIcon className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-fit"
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="relative">
                    <AvatarImage src={data?.user?.name} alt={data?.user.name} />
                    <AvatarFallback>{data?.user.name.charAt(0)}</AvatarFallback>
                    <Badge className="w-[10px] h-[10px] bg-green-600 rounded-full absolute bottom-0 right-0 ring-1 ring-green-400">
                      <Check />
                    </Badge>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-medium capitalize">
                      {data?.user.name}
                    </span>
                    <span className="truncate text-xs lowercase">
                      {data?.user.email}
                    </span>
                  </div>
                </div>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => redirect("/upgrade")}
              >
                <SparklesIcon />
                Upgrade to Pro
              </DropdownMenuItem>
            </DropdownMenuGroup>
            {/*<DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <BadgeCheckIcon />
                Account
              </DropdownMenuItem>
              <DropdownMenuItem>
                <CreditCardIcon />
                Billing
              </DropdownMenuItem>
              <DropdownMenuItem>
                <BellIcon />
                Notifications
              </DropdownMenuItem>
            </DropdownMenuGroup>*/}
            <DropdownMenuSeparator />
            <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
              <LogOutIcon />
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
