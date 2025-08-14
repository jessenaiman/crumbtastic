"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu"
import { Moon, Sun, Palette, Cookie, CakeSlice, Heart } from "lucide-react"

export function ThemeSwitcher() {
  const { setTheme, theme: activeTheme, resolvedTheme } = useTheme()

  const themes = [
    { name: "Classic Bakery", value: "light", icon: <Cookie /> },
    { name: "Sprinkles", value: "sprinkles", icon: <CakeSlice /> },
    { name: "Blueberry", value: "blueberry", icon: <Heart /> },
  ]
  
  const handleThemeChange = (newTheme: string) => {
    // This logic ensures we keep the user's light/dark preference when changing themes.
    const isDark = resolvedTheme === 'dark';
    if (newTheme === 'light' || newTheme === 'dark') { // This is for the light/dark toggle
        setTheme(newTheme);
    } else { // This is for the color theme change
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    }
  }

  // Set initial theme from localStorage on mount
  React.useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const isDark = document.documentElement.classList.contains('dark');
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    if(isDark) {
        setTheme('dark');
    } else {
        setTheme('light');
    }
  }, [setTheme]);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon">
          <Palette className="h-5 w-5" />
          <span className="sr-only">Open theme switcher</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          <Sun className="mr-2 h-4 w-4" />
          <span>Light</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          <Moon className="mr-2 h-4 w-4" />
          <span>Dark</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
         <DropdownMenuSub>
          <DropdownMenuSubTrigger>
            <Palette className="mr-2 h-4 w-4" />
            <span>Color Theme</span>
          </DropdownMenuSubTrigger>
          <DropdownMenuPortal>
            <DropdownMenuSubContent>
              {themes.map((theme) => (
                <DropdownMenuItem key={theme.value} onClick={() => handleThemeChange(theme.value)}>
                  <div className="mr-2 h-4 w-4">{theme.icon}</div>
                  <span>{theme.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuSubContent>
          </DropdownMenuPortal>
        </DropdownMenuSub>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
