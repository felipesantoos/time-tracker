"use client"

import { Settings } from "lucide-react"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

export function NavUser({
  onSettingsClick,
}: {
  onSettingsClick: () => void
}) {
  return (
    <SidebarMenu className="h-full w-full">
      <SidebarMenuItem className="h-full w-full">
        <SidebarMenuButton
          tooltip="Settings"
          onClick={onSettingsClick}
          size="lg"
          className="h-full"
        >
          <Settings />
          <span>Settings</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

