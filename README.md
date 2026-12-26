# sadia14.github.io

Personal academic site. Plain HTML, CSS and JavaScript, with no build step.

- `index.html`: all content. Each tab is one `<section data-tab>`.
- `style.css`: colours are at the top.
- `script.js`: tab switching and the home illustration.
- `logos/`: logos for the Experience and Education tabs.
- `Sadia_Kamal_CV.pdf`: the public CV. Replace this file to update it.

**Add a paper:** copy an `<li>` in the Publications section and edit it.

**Publish:** push to `main` in a repository named `sadia14.github.io`, then set
Settings > Pages > Deploy from a branch > `main` / root.

**After editing `style.css` or `script.js`:** change the `?v=...` value after its name in
`index.html`, so browsers load the new file instead of a saved copy.
