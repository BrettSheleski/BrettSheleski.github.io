// Click a photo to see it bigger without leaving the page. Clicking anywhere,
// or pressing Escape, closes it. Without scripts, the link opens the photo.

export function setUpViewer(): void {
  let viewer: HTMLDialogElement | undefined;

  document.addEventListener("click", (event) => {
    // Leave "open in a new tab" clicks alone
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>(".photo a, .gallery a");
    const thumb = link?.querySelector("img");
    if (!link || !thumb) return;

    event.preventDefault();
    viewer ??= createViewer();
    show(viewer, link.href, thumb.alt, link.closest("figure")?.querySelector("figcaption")?.textContent ?? "");
  });
}

function createViewer(): HTMLDialogElement {
  const viewer = document.createElement("dialog");
  viewer.className = "viewer";
  viewer.setAttribute("aria-label", "Bigger photo");
  viewer.innerHTML = `<button type="button" class="btn-close btn-close-white" aria-label="Close"></button><img alt=""><p></p>`;
  viewer.addEventListener("click", () => viewer.close());
  document.body.append(viewer);
  return viewer;
}

function show(viewer: HTMLDialogElement, src: string, alt: string, caption: string): void {
  const image = viewer.querySelector("img");
  const text = viewer.querySelector("p");
  if (!image || !text) return;

  image.src = src;
  image.alt = alt;
  text.textContent = caption;
  text.hidden = caption === "";
  viewer.showModal();
}
