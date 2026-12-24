---
title: SCORM API Wrapper (my fork)
summary: The pipwerks SCORM wrapper, minus the crash when a course runs in an iframe on another domain.
order: 5
cover: /assets/images/scorm-origin.svg
cover_alt: Diagram of a course inside a page from another domain, carrying on without an LMS
cover_whole: true
tip: true
links:
  - text: My fork on GitHub
    url: https://github.com/BrettSheleski/scorm-api-wrapper
  - text: The pull request
    url: https://github.com/pipwerks/scorm-api-wrapper/pull/44
---
SCORM is how online courses talk to the learning management system (LMS) they're running in. The [pipwerks wrapper](https://github.com/pipwerks/scorm-api-wrapper) is a popular bit of JavaScript that handles the talking.

## The problem

When a course starts, the wrapper looks through the windows around it for the LMS. Put that course in an iframe on a different domain and the browser won't allow the look. It throws a security error, the wrapper doesn't catch it, and the course crashes before it shows up. The same thing can happen when another site opens the course in a new tab.

I ran into this hosting courses from lots of different authors on a site with no LMS.

## The fix

My fork checks whether it's allowed to look first. If it isn't, it reports that there's no LMS, and the course carries on.

I sent the fix to the original project in June 2019. It has an approval and a "Should merge," but it hasn't been merged. My fork is the original plus that one change, so you can swap in [its copy of the file](https://github.com/BrettSheleski/scorm-api-wrapper/blob/master/src/JavaScript/SCORM_API_wrapper.js):

```html
<script src="SCORM_API_wrapper.js"></script>
```

All the credit for the wrapper itself goes to Philip Hutchison and the people who've contributed to it.
