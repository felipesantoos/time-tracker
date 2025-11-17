"use client"

import { Clock, FolderKanban, BarChart3 } from "lucide-react"
import { NavMain } from "./sidebar/NavMain"
import { NavUser } from "./sidebar/NavUser"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

interface SidebarProps {
  activeView: string
  onViewChange: (view: string) => void
  onSettingsClick: () => void
}

const navItems = [
  { id: "today", title: "Timer", icon: Clock },
  { id: "projects", title: "Projects", icon: FolderKanban },
  { id: "week", title: "Reports", icon: BarChart3 },
]

export default function AppSidebar({ activeView, onViewChange, onSettingsClick }: SidebarProps) {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-black/10 data-[state=open]:text-black">
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-black text-white">
                <span className="font-bold text-lg">T</span>
              </div>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">Time Tracker</span>
                <span className="truncate text-xs text-black/60">Track your time</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={navItems} activeView={activeView} onViewChange={onViewChange} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser onSettingsClick={onSettingsClick} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
