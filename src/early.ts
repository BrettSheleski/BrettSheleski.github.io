// Runs before the page is drawn, so a saved light or dark choice never
// flashes the wrong colors.
import { savedMode, showMode } from "./color-mode";

document.documentElement.classList.add("js");
showMode(savedMode());
