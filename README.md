# brett.sheleski.com

My personal site. It's built with [Jekyll](https://jekyllrb.com/), [Bootstrap](https://getbootstrap.com/) and a little TypeScript, and hosted on GitHub Pages.

## Preview it

You need Ruby 3.4 (with DevKit on Windows) and Node 26. The first time:

```
bundle install
npm install
```

Then, every time:

```
npm start
```

That opens the site in your browser and rebuilds the TypeScript, Sass and pages as you edit. Restart it after changing `_config.yml`. TypeScript errors show in the terminal, and they stop the real deploy.

## Where things are

| Path | What it is |
|---|---|
| `_sass/_theme.scss` | **The whole look**: colors, fonts, spacing, corners |
| `/style-guide/` | A hidden page showing every color and component |
| `_software/`, `_woodworking/`, `_random/` | One file per project |
| `_posts/` | Posts |
| `_includes/`, `_layouts/` | Reusable pieces and page shells |
| `_plugins/` | Opens links to other sites in a new tab, and gives shared links the project's own picture |
| `_sass/components/` | Styles for each piece |
| `_sass/_bootstrap-parts.scss` | Which parts of Bootstrap are included |
| `assets/css/pages/`, `src/pages/` | Styles and scripts for single pages |

## Add a project

Make a Markdown file in the right folder. Its file name becomes the address, so `_woodworking/my-board.md` is at `/woodworking/my-board/`.

```markdown
---
title: My board
summary: One line for the card and the top of the page.
category: cribbage-boards
order: 5
featured: true
cover: /assets/images/placeholder.svg
cover_alt: What the picture shows
cover_caption: Optional caption
facts:
  Wood: Oak
  Size: Long
photos:
  - src: /assets/images/placeholder.svg
    alt: What the picture shows
    caption: Optional caption
---
The story goes here.
```

- `category` is only for woodworking: `cribbage-boards` or `other`.
- `order` sorts the lists. `featured` puts it on the homepage.
- `cover` is the picture on the card. On woodworking and random pages, it is also the big photo at the top, so there is no need to repeat it in `photos`. For a screenshot, add `cover_top: true` to keep its top left in view. For a diagram, add `cover_whole: true` to show all of it.
- `tall_photos: true` suits photos taken with the phone upright.
- `facts` and `photos` are optional, and `facts` can have any names you like.
- Software can also have a `status` and a list of `links`, each with `text` and `url`. `tip: true` adds the tip link, and `ask` adds a contact line.

For a post, make `_posts/YYYY-MM-DD-some-title.md` with a `title` and `description`.

**Photos are public forever once committed**, even if deleted later. Resize them, strip their metadata, and check them first.

## Ready-made pieces

These work in any Markdown file:

```liquid
{% include photo.html src="/assets/images/placeholder.svg" alt="What it shows" caption="Optional" %}

{% include gallery.html photos=page.photos %}

{% include before-after.html before="/assets/images/placeholder.svg" after="/assets/images/placeholder.svg" before_alt="A pile of wood" after_alt="A table" %}

{% include callout.html type="warning" title="Heads up" text="This is **Markdown**." %}
```

Add `zoom=true` to a photo to show it bigger when clicked. Callout types are `primary`, `success`, `info`, `warning` and `danger`. Project pages show `photos` at the bottom by themselves, so you only need the gallery line on other pages.

### GitHub Gists

```liquid
{% include github-gist.html id="BrettSheleski/a54bba8bca02bab0d7c023ff96575c12" %}

{% include github-gist.html id="BrettSheleski/a54bba8bca02bab0d7c023ff96575c12" file="tts.sh" %}
```

Use `file` to show one file from a gist that has several. A plain link always shows too, in case the embed doesn't load.

## Custom HTML

**1. HTML inside a Markdown file.** Just type it. Add `markdown="1"` to use Markdown inside a tag:

```html
Some *Markdown*, then:

<div class="row" markdown="1">
<div class="col-md-6" markdown="1">
**Left** side
</div>
<div class="col-md-6">Right side</div>
</div>
```

**2. A whole page or project in HTML.** Name it `.html` instead of `.md` and keep the front matter:

```html
---
title: My HTML page
permalink: /my-html-page/
---
<p class="lead">All HTML, inside the normal site design.</p>
```

**3. A bare page.** No menu, no footer, no design. The page controls everything:

```html
---
title: My bare page
permalink: /my-bare-page/
layout: bare
bootstrap: false
styles: [my-page]
scripts: [my-page]
---
<h1 class="wild">Anything goes</h1>
```

Leave out `bootstrap: false` to keep Bootstrap and the theme.

### Styles and scripts for one page

`styles` and `scripts` work on any page and load only there. For `styles: [my-page]`, make `assets/css/pages/my-page.scss`. The two `---` lines are required, and `tools` gives you the theme's variables and Bootstrap's mixins:

```scss
---
---
@import "tools";

.wild {
  color: $coral-dark;

  @include media-breakpoint-up(md) {
    font-size: 6rem;
  }
}
```

For `scripts: [my-page]`, make `src/pages/my-page.ts`:

```ts
const heading = document.querySelector<HTMLHeadingElement>(".wild");
heading?.addEventListener("click", () => heading.classList.toggle("text-uppercase"));
```

## Change the look

Edit `_sass/_theme.scss`, then check `/style-guide/`. Keep text easy to read: at least 4.5:1 contrast in both modes.

To change fonts, edit `scripts/copy-fonts.ts`, run `npm run fonts`, then update `_sass/components/_fonts.scss` and the theme file.
