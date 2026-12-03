---
description: "How this documentation is built with Zensical, published below the page, and how its garment and cloth lists are kept up to date."
---

# This documentation

It lives in its own repository, [neoneye/sew-fantasy-docs](https://github.com/neoneye/sew-fantasy-docs), and is published
below the page, at <https://neoneye.github.io/sew-fantasy/documentation/>.

## Changing it

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
.venv/bin/zensical serve
```

Open <http://localhost:8000/sew-fantasy/documentation/>. The pages are Markdown files under `docs/`, and the menu is the
`nav` in `mkdocs.yml`.

The pages [Every garment](../garments/index.md) and [Cloths and prints](../garments/cloths.md) are taken from the code. With
both repositories side by side, this writes them anew:

```bash
node tools/tables.mjs
```

## How it is published

GitHub gives each repository one site, and the address `/sew-fantasy/` belongs to the repository `sew-fantasy`. So that
repository's workflow (`.github/workflows/pages.yml`) builds both: the page with Jekyll, and this documentation into the
folder `documentation`. It runs when the code changes, and once a day to pick up changes here.

A change to the documentation can be published at once by starting that workflow by hand, under **Actions → Pages → Run
workflow**, or with:

```bash
gh workflow run pages.yml --repo neoneye/sew-fantasy
```
