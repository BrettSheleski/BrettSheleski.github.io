---
title: Comchap and Comcut
summary: Comchap marks the commercials in your recordings as chapters. Comcut cuts them out.
order: 2
featured: true
cover: /assets/images/recording-chapters.svg
cover_alt: Diagram of a recording with its commercials marked, then with them cut out
cover_whole: true
tip: true
links:
  - text: Comchap on GitHub
    url: https://github.com/BrettSheleski/comchap
  - text: Report a problem
    url: https://github.com/BrettSheleski/comchap/issues
redirect_from:
  - /2019/01/19/comchap-automatic-commercial-detection.html
---
{% include callout.html type="danger" title="Name an output file" text="If you don't, both of these **overwrite the original recording**. Comcut's cuts are permanent, and commercial detection does make mistakes." %}

I wrote these for Plex to run after its DVR finished a recording. Plex has since built something very similar right in, so I don't really use them anymore. I kept them general-purpose on purpose, though, so they work on recordings from anywhere.

They're two Bash scripts. [Comskip](https://github.com/erikkaashoek/Comskip) finds the commercials and [FFmpeg](https://ffmpeg.org/) does the work on the video, without re-encoding it.

- **Comchap** adds chapters, so you can skip a whole commercial break with one button. Nothing is removed.
- **Comcut** removes the breaks, and adds chapters where they used to be.

## Set it up

You need Bash, FFmpeg and a working copy of Comskip. Then:

```bash
git clone https://github.com/BrettSheleski/comchap.git
cd comchap
chmod +x comchap comcut
```

## Use it

```bash
./comchap show.ts show-chapters.ts
./comcut show.ts show-no-ads.ts
```

A few options worth knowing:

| Option | What it does |
|---|---|
| `--comskip=PATH` | Where Comskip is, if it isn't on your path |
| `--ffmpeg=PATH` | The same, for FFmpeg |
| `--comskip-ini=PATH` | Comskip settings to use (normally `~/.comskip.ini`) |
| `--keep-edl` | Keep the list of commercials Comskip found |
| `--lockfile=PATH` | Wait your turn, so two recordings don't process at once |

The [README](https://github.com/BrettSheleski/comchap#readme) has the rest. There are also PowerShell versions of both.

## Use it with Plex

Try [Plex's own commercial detection](https://support.plex.tv/articles/115003944134-removing-commercials/) first. If you'd rather use Comchap, Plex can run a script on each recording when it finishes.

1. Make a script like the one below, with the full path to wherever you put Comchap.
2. Save it as `comchap.sh` in a folder named `Scripts` inside your [Plex data folder](https://support.plex.tv/articles/202915258-where-is-the-plex-media-server-data-directory-located/), and make it executable.
3. In Plex's DVR settings, enter just the file name, `comchap.sh`, as the postprocessing script.

```bash
#!/usr/bin/env bash
/path/to/comchap/comchap "$1"
```

{% include callout.html type="warning" title="This one overwrites on purpose" text="Plex hands the script one file and expects to get that same file back, so there's no output file here. Comchap only adds chapters. If you swap in Comcut, there's no undo." %}

Plex runs the script as its own user, so that user needs to be able to run Comskip and FFmpeg too.

## Thanks

To [Reed97123](https://github.com/Reed97123), [mgafner](https://github.com/mgafner), [coltc50](https://github.com/coltc50), [gesa](https://github.com/gesa), [tadakk](https://github.com/tadakk) and [TommyPaulkDell](https://github.com/TommyPaulkDell), who fixed things and added things, and to everyone who worked on Comskip, which does the hard part.
