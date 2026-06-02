"use client";

import { Moon, Sun } from "@gravity-ui/icons";
import { Switch } from "@heroui/react";
import { useTheme } from "@/context/Themecontext";

export function WithIcons() {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="flex gap-3">
      <Switch
        aria-label="Cambiar modo oscuro"
        isSelected={darkMode}
        onChange={(isSelected) => setDarkMode(isSelected)}
        size="lg"
      >
        {({ isSelected }) => (
          <Switch.Control>
            <Switch.Thumb>
              <Switch.Icon>
                {isSelected ? (
                  <Sun className="size-3 text-inherit opacity-100" />
                ) : (
                  <Moon className="size-3 text-inherit opacity-70" />
                )}
              </Switch.Icon>
            </Switch.Thumb>
          </Switch.Control>
        )}
      </Switch>
    </div>
  );
}
