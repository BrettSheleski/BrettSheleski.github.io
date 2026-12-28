// Loaded on every page that uses Bootstrap.
import "bootstrap/js/dist/collapse"; // the phone menu
import { toggleMode } from "./color-mode";
import { setUpViewer } from "./photo-viewer";

for (const button of document.querySelectorAll<HTMLButtonElement>(".mode-toggle")) {
  button.addEventListener("click", toggleMode);
}

setUpViewer();

// GitHub adds its own links to gists after the page is built. Open those in a
// new tab too, like every other outside link (_plugins/external_links.rb).
for (const link of document.querySelectorAll<HTMLAnchorElement>(".gist-embed a")) {
  link.target = "_blank";
  link.rel = "noopener";
}
