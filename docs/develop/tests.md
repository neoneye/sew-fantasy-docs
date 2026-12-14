---
description: "Sew Fantasy's tests: how to run them, and what they check."
---

# Tests

```bash
node test.mjs
```

It joins the parts and runs the checks embedded in the page, on up to eight cores at once (about 20 minutes on eight;
`--garments=jeans,bikini` tries only those garments in under a minute, `--serial` runs everything in one process): tape
girths against the sliders, every garment at default and extreme sizes, the seam walk (joined edges must match in flat
length), the marker, stitch thread paths and tile wrap.

Each test is told on stderr as it finishes, so a long run shows how far it has come and a failure is seen at once:

```text
[ 12/179]   34 s  ok   body: tape girths equal the measurements 0.4 s
[ 13/179]   35 s  FAIL garments: seam walk — joined edges have matching flat lengths (part) 1.2 s: …
```

how many of all the runs are done, the seconds so far, the result, the test's name (*(part)* for one thread's share of a
test that walks the garments) and how long it took. The list of every test and the count of passed and failed go to
stdout at the end, so `node test.mjs > results.txt` keeps the list and still shows the progress.

| Option | What it does |
|---|---|
| `--garments=jeans,bikini` | tries only those garments, in under a minute |
| `--serial` | runs everything in one process |

The [local server](server.md) has tests of its own, against a pretend OpenRouter:

```bash
.venv/bin/python server/test_app.py
```
