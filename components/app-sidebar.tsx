import * as React from "react";
import { GalleryVerticalEnd } from "lucide-react";
import {
  HomeIcon,
  CheckBadgeIcon,
  UsersIcon,
  CalendarDateRangeIcon,
  DocumentPlusIcon,
  ChartBarIcon,
  ArrowLeftStartOnRectangleIcon,
} from "@heroicons/react/24/outline";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarRail,
} from "@/components/ui/sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader className="bg-slate-800 border-slate-700 text-white pt-6">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex flex-col gap-0.5 leading-none mt-1.5 mb-2 pl-3">
              <span className="font-bold text-2xl">Alumni Hub</span>
              <span className="opacity-50 text-[12px]">admin Portal</span>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <div className="bg-slate-600 h-0.5"></div>
      <SidebarContent className="bg-slate-800 border-slate-700 text-white">
        <SidebarGroup>
          <SidebarMenu className="text-white">
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-slate-600 p-5 text-slate-300 font-semibold ">
                <HomeIcon className="h-6 w-6" />
                <a className="font-medium pl-5 ">Dashboard</a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-slate-600 p-5 text-slate-300 font-semibold">
                <CheckBadgeIcon className="h-6 w-6" />
                <a className="font-medium  pl-5">Approvals</a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-slate-600 p-5 text-slate-300 font-semibold">
                <CalendarDateRangeIcon className="h-6 w-6" />
                <a className="font-medium  pl-5">Events</a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-slate-600 p-5 text-slate-300 font-semibold">
                <DocumentPlusIcon className="h-6 w-6" />
                <a className="font-medium  pl-5">News</a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-slate-600 p-5 text-slate-300 font-semibold">
                <ChartBarIcon className="h-6 w-6" />
                <a className="font-medium  pl-5">Reserch</a>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton className="hover:bg-slate-600 p-5 text-slate-300 font-semibold">
                <UsersIcon className="h-6 w-6" />
                <a className="font-medium  pl-5">Users</a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarMenuItem className="bg-slate-800 text-white pb-2">
        <SidebarMenuButton className="hover:bg-slate-600 p-5 text-red-400 font-semibold">
          <ArrowLeftStartOnRectangleIcon className="h-6 w-6" />
          <a className="font-medium  pl-5 ">Logout</a>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarRail />
    </Sidebar>
  );
}
