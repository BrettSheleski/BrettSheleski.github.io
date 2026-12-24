// Light or dark. With nothing saved, the stylesheet follows the device.
export type Mode = "light" | "dark";

const key = "color-mode";
const deviceIsDark = matchMedia("(prefers-color-scheme: dark)");

export function savedMode(): Mode | null {
  try {
    const value = localStorage.getItem(key);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null; // storage can be blocked; just follow the device
  }
}

export function showMode(mode: Mode | null): void {
  if (mode) document.documentElement.dataset.bsTheme = mode;
  else delete document.documentElement.dataset.bsTheme;
}

/** Switches modes. Going back to the device's own mode forgets the choice. */
export function toggleMode(): void {
  const device: Mode = deviceIsDark.matches ? "dark" : "light";
  const next: Mode = (savedMode() ?? shownMode() ?? device) === "dark" ? "light" : "dark";
  const choice = next === device ? null : next;
  showMode(choice);
  try {
    if (choice) localStorage.setItem(key, choice);
    else localStorage.removeItem(key);
  } catch {
    // Not saved, but the page still changes
  }
}

function shownMode(): Mode | null {
  const value = document.documentElement.dataset.bsTheme;
  return value === "light" || value === "dark" ? value : null;
}
