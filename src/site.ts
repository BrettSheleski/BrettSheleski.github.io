// Loaded on every page that uses Bootstrap.
import "bootstrap/js/dist/collapse"; // the phone menu
import { toggleMode } from "./color-mode";

for (const button of document.querySelectorAll<HTMLButtonElement>(".mode-toggle")) {
  button.addEventListener("click", toggleMode);
}
