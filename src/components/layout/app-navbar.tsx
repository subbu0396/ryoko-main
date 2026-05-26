"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useState } from "react"
import { Menu, LayoutDashboard, Download, MapPin, User, Settings, LogOut } from "lucide-react"
import { NAV_ITEMS, MOCK_USER } from "@/lib/constants"
import { useUserStore } from "@/stores/user-store"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ReactNode> = {
  LayoutDashboard: <LayoutDashboard className="w-4 h-4" />,
  Download: <Download className="w-4 h-4" />,
  MapPin: <MapPin className="w-4 h-4" />,
}

function isActiveLink(pathname: string, href: string): boolean {
  if (href === "/app") return pathname === "/app"
  return pathname.startsWith(href)
}

export function AppNavbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const initial = MOCK_USER.name.charAt(0).toUpperCase()

  return (
    <nav
      className="sticky top-0 z-40 bg-white border-b border-gray-200"
      aria-label="App navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        {/* Left: Logo */}
        <Link
          href="/app"
          className="font-bold text-lg tracking-tight text-gray-900"
        >
          Ryoko
        </Link>

        {/* Center: Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const active = isActiveLink(pathname, item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-medium transition pb-0.5",
                  active
                    ? "text-gray-900 border-b-2 border-brand-accent"
                    : "text-gray-500 hover:text-gray-900"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        {/* Right: Avatar + Mobile menu */}
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger
              className="rounded-full outline-none"
              aria-label="User menu"
            >
              <div className="bg-gray-200 text-gray-600 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium cursor-pointer hover:ring-2 hover:ring-gray-300 transition">
                {initial}
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel>
                  <div className="flex flex-col">
                    <span className="font-medium">{MOCK_USER.name}</span>
                    <span className="text-xs text-muted-foreground">{MOCK_USER.email}</span>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push("/app/profile")}>
                <User className="h-4 w-4 mr-2" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push("/app/settings")}>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  useUserStore.getState().signOut()
                  router.push("/login")
                }}
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Mobile hamburger */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className="p-1.5 text-gray-500 hover:text-gray-900 transition"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </SheetTrigger>
              <SheetContent side="right" className="w-64 p-0">
                <div className="flex flex-col py-6">
                  <div className="px-4 pb-4 border-b border-gray-100">
                    <span className="font-bold text-lg tracking-tight text-gray-900">
                      Ryoko
                    </span>
                  </div>
                  <div className="flex flex-col gap-1 px-2 pt-4">
                    {NAV_ITEMS.map((item) => {
                      const active = isActiveLink(pathname, item.href)
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition",
                            active
                              ? "bg-gray-100 text-gray-900"
                              : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                          )}
                        >
                          {iconMap[item.icon]}
                          {item.label}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}
