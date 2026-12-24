---
title: Comchap and Comcut
summary: Comchap marks the commercials in your recordings as chapters. Comcut cuts them out.
order: 2
featured: true
cover: /assets/images/recording-chapters.svg
cover_alt: Diagram of a recording with its commercials marked, then with them cut out
cover_whole: true
links:
  - text: Comchap on GitHub
    url: https://github.com/BrettSheleski/comchap
  - text: Report a problem
    url: https://github.com/BrettSheleski/comchap/issues
---
{% include callout.html type="danger" title="Name an output file" text="If you don't, both of these **overwrite the original recording**." %}

```bash
comchap show.ts show-chapters.ts
comcut show.ts show-no-ads.ts
```

Placeholder. Setup steps go here.
