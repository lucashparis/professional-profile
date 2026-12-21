"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"

export function ModeToggle() {
    const { resolvedTheme, setTheme } = useTheme()
    const { t } = useTranslation()

    const toggleTheme = () => {
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    return (
        <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="cursor-pointer relative"
        >
            <Moon className="h-[1.2rem] w-[1.2rem] transition-all dark:scale-0 dark:-rotate-90" aria-hidden="true" />
            <Sun className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" aria-hidden="true" />
            <span className="sr-only">{t("menu.toggleTheme")}</span>
        </Button>
    )
}
