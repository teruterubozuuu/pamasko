
"use client";

import { MoonIcon, Share, ShareIcon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { Toggle } from "./ui/toggle";
import { useTheme } from "next-themes";

export default function Header() {
    const { theme, setTheme } = useTheme();

    const handleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <header className="flex items-center justify-between">
            <div>
                <h1 className="font-head text-3xl text-primary">Pamasko</h1>
                <p className="text-xs">It's that time of the year again</p>
            </div>

            <div className="flex items-center gap-3">
                <Button size="sm" className="cursor-pointer">
                    <ShareIcon className="group-aria-pressed/toggle:fill-foreground"/>
                </Button>

                <Toggle
                    aria-label="Toggle theme"
                    size="sm"
                    variant="outline"
                    pressed={theme === "dark"}
                    onPressedChange={handleTheme}
                    className="cursor-pointer"
                >
                    {theme === "dark" ? (
                        <MoonIcon/>
                    ) : (
                        <Sun />
                    )}
                </Toggle>
            </div>
        </header>
    );
}
