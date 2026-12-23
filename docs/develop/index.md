---
description: "Working on Sew Fantasy's code: the page is kept as part files joined by Jekyll; how to see and test a change."
---

# Working on the page

The code is in [neoneye/sew-fantasy](https://github.com/neoneye/sew-fantasy); this documentation is in
[neoneye/sew-fantasy-docs](https://github.com/neoneye/sew-fantasy-docs).

The page is too large to keep in one file. `index.html` starts with Jekyll front matter and consists of
`include_relative` lines, one for each file under `parts/`. They are joined into one self-contained page when the site is
built. It cannot be opened straight from disk. three.js is loaded from a CDN (jsDelivr), version 0.187, by the import
map in `index.html`; its two lines name the version. To move to another, change both, read the
[migration guide](https://github.com/mrdoob/three.js/wiki/Migration-Guide) for every release in between, and compare
renders of a few garments, cloths and the face before and after: the shaders' additions in `parts/` replace three.js's
own shader pieces by name (`#include <color_fragment>` and the like), and a piece that is renamed or rewritten leaves an
addition out without any error.

## Seeing the page

=== "With the local server"

    ```bash
    .venv/bin/python server/app.py
    ```

    Joins the parts anew at every reload. See [the local server](server.md) for how to install it. Open
    <http://127.0.0.1:5050>.

=== "With Node"

    ```bash
    node assemble.mjs out.html
    ```

    Writes the finished page to `out.html`, which opens straight from disk. Write it somewhere outside the repository, or
    delete it afterwards.

=== "With Jekyll"

    ```bash
    bundle install
    bundle exec jekyll serve
    ```

    As GitHub Pages builds it; open <http://localhost:4000>. It needs Ruby 3.3 (the `github-pages` gem does not install on
    Ruby 4; with Homebrew, `brew install ruby@3.3` and put `/opt/homebrew/opt/ruby@3.3/bin` first on your `PATH`). If the
    build stops with `Invalid US-ASCII character`, run `export LC_ALL=en_US.UTF-8` first.

!!! warning

    No part may contain two opening braces in a row, or an opening brace and a percent sign: Jekyll reads them as Liquid and
    the site stops building. `assemble.mjs` and the tests refuse such a part.

## The parts

In the order they are joined:

| File | What is in it |
|---|---|
| `parts/style.css` | the page's styles |
| `parts/body.html` | the page's markup: header, side panels, canvas |
| `parts/shared-01-body.js` | test harness, small helpers, measurements, figures and the body model |
| `parts/shared-01b-shoulder.js` | the rounded join of arm and torso |
| `parts/shared-01c-hand.js` | the hand's fingers |
| `parts/shared-02-shell-pieces.js` | the garment shell, charts, and how one pattern piece is built and unrolled |
| `parts/shared-03-drafting-trousers.js` | shared drafting blocks; trousers, jeans, shorts |
| `parts/shared-04-shirt-dress.js` | hosiery, shirt, dress, slip dress, skirt, tops, halter dress |
| `parts/shared-05-swim.js` | swimwear: monokini, panel suit, wrap, swimsuit, rash suit, cut-out suit |
| `parts/shared-06-suits.js` | catsuit, hazmat suit, plunge dress, halter top |
| `parts/shared-07-qipao-uniforms.js` | the qipao block that jackets, coats and uniforms are cut from; crew suit, striped suit, patrol uniform, long dress |
| `parts/shared-08-more-suits.js` | halter bodysuit, sequin and tailored jumpsuits, sequin scrolls, bikini |
| `parts/shared-08b-bodysuits.js` | open-back bodysuit, mesh zip bodysuit, fly-back, pearl racer and racer-back swimsuits, tank suits (python, gold and silver zip), lace-up swimsuit, swimsuit with mesh insets |
| `parts/shared-08c-tops.js` | halter ties, folds, and six tops: V-neck halters, crossed halter, wrap-front tee, wide-band halter, lace-back bralette |
| `parts/shared-08d-shorts.js` | suede shorts with zip pockets, high-waisted faux-leather shorts, mesh-panel brief |
| `parts/shared-08e-ladder.js` | folds at ankles and wrists, two ladder-back catsuits, silver leggings |
| `parts/shared-08f-sets.js` | lace edging, white rib set, silver high-neck set, knit dress |
| `parts/shared-08g-tutu.js` | tulle skirt with a frilled hem |
| `parts/shared-08h-reddresses.js` | two red dresses |
| `parts/shared-08i-corset.js` | holographic corset with wings |
| `parts/shared-08j-jackets.js` | cropped shiny bomber, printed satin shirt |
| `parts/shared-08k-minis.js` | two mini dresses: strapless and ruched, a draped halter over a ruched skirt |
| `parts/shared-08l-romper.js` | sequin romper |
| `parts/shared-08m-tee.js` | T-shirt with cap sleeves |
| `parts/shared-08n-cardigan.js` | cropped cardigan |
| `parts/shared-08o-overalls.js` | denim overalls |
| `parts/shared-08p-sheerhalter.js` | bows of tape; see-through beach dress |
| `parts/shared-08q-tierdress.js` | check dress in tiers with puff sleeves |
| `parts/shared-08r-bardot.js` | off-the-shoulder ruffled dress |
| `parts/shared-08s-leathers.js` | two biker jackets, red zip jacket, leather rider trousers |
| `parts/shared-08t-knits-velvet.js` | dresses in velvet, lace and knitting |
| `parts/shared-08u-coats-hoodie.js` | band jacket with braid, faux-fur coats, hoodie, jumpers |
| `parts/shared-08v-lace-corduroy.js` | lace brief with tulle drapes, corduroy skirt |
| `parts/shared-08w-wool-knit.js` | fur-collar coat, belted leather jacket, wool jacket, mohair and other knits, trousers |
| `parts/shared-08x-old-linen.js` | gathered frills; lace camisole, voile chemisette, silk gown, combinations, trench coat |
| `parts/shared-08y-spikes.js` | halter corset set with spikes |
| `parts/shared-08z-costumes.js` | black leather costume, gold lamé jacket and other costumes |
| `parts/shared-08za-seventies.js` | 1970s catalogue outfits in rust corduroy and a stone plaid |
| `parts/shared-08zf-oringdress.js` | cut-out mini dress |
| `parts/shared-08zb-windbreakers.js` | two 1980s nylon jackets with hoods |
| `parts/shared-08zc-trackjacket.js` | 1980s track jacket |
| `parts/shared-08zd-workvest.js` | 1980s quilted work vest |
| `parts/shared-08ze-laceshorts.js` | wet-look shorts laced up the back |
| `parts/shared-08zg-trucker.js` | 1980s denim trucker jacket |
| `parts/shared-08zh-eighties.js` | more of the 1980s, from a varsity jacket; a garment worn over another (`wornOver`) |
| `parts/shared-08zi-future.js` | the future as the 1980s drew it: long coats, clear rainwear, padding and chrome |
| `parts/shared-08zj-nineties.js` | the 1990s |
| `parts/shared-08zk-nineteen-hundreds.js` | the 1900s: walking skirt, shirtwaist, drawers, bathing dress, Norfolk suit |
| `parts/shared-08zl-eighteen-fifties.js` | the 1850s: crinoline cage, dome skirts, chemise, Bloomer costume, waistcoat |
| `parts/shared-08zm-gloves.js` | gloves, drafted on the posed hand |
| `parts/shared-08zn-knickers.js` | French knickers and bloomers |
| `parts/shared-08zo-hivis.js` | hi-vis and emergency uniforms, rings of reflective tape; ten more uniforms |
| `parts/shared-08zp-miami.js` | Miami, the 1980s: a linen suit over a T-shirt, a blazer with its sleeves pushed up |
| `parts/shared-08zq-crochet.js` | the crocheted bikini |
| `parts/shared-08zr-cabincrew.js` | cabin crew uniforms: a skirt suit, a summer shirt and skirt, a waistcoat and trousers |
| `parts/shared-09a-garments.js` | the garment catalogue: every garment, with its fit sliders |
| `parts/shared-09b-cloths.js` | cloths and the list of prints |
| `parts/shared-09c-categories.js` | product and texture groups, and the cloths of each garment; after a change of cloths the test says what the table should hold |
| `parts/shared-09d-lab.js` | the Lab's Randomize: how badly a cloth suits a garment, and a random look within the limits |
| `parts/shared-09e-look.js` | the look: the garments worn at once, by slot (top, bottom, over or all-in-one), as data |
| `parts/shared-09f-mannequins.js` | the file a saved mannequin is exported to: writing it, reading it and refusing a bad one |
| `parts/shared-09g-examples.js` | the examples on Home, written by `tools/example.mjs` from exported files |
| `parts/shared-10-prints-cloth.js` | how prints, weaves and embossed leathers are drawn |
| `parts/shared-11-machines.js` | sewing machines, stitch geometry, seam types |
| `parts/shared-12-tests.js` | the tests `node test.mjs` runs |
| `parts/shared-13a-document-text.js` | the instructions' wording: seam how-tos, glossary, the document's styles |
| `parts/shared-13b-document.js` | the instructions as a model, and as HTML, Markdown and JSON |
| `parts/shared-13c-pattern.js` | the pattern at full size: its model of the pieces, the layout, the PDF |
| `parts/shared-13d-pattern-dxf.js` | the pattern as DXF (AAMA / ASTM layers) |
| `parts/shared-13e-order.js` | an order: what decides a garment's pieces, as plain data, and what is made from it |
| `parts/ui-01-machine.js` | the 3D close-up of a sewing machine |
| `parts/ui-02-scene.js` | page state, renderer, scene, studio backdrop |
| `parts/ui-03-figure.js` | mesh helpers, mannequin finishes, head, hair, hands |
| `parts/ui-03b-hair-old.js` | hairstyles from 1850 to 1920, and the ropes, buns and ringlets they are built from |
| `parts/ui-03c-hair-1920.js` | hairstyles from 1920 to 1950 |
| `parts/ui-03d-hair-1950.js` | hairstyles from 1950 to 1980, and the ponytail's tail |
| `parts/ui-03e-hair-punk.js` | punk and goth hairstyles, and spikes of hair |
| `parts/ui-04-shoes.js` | shoes and feet |
| `parts/ui-04b-headwear.js` | hats, face covers and glasses |
| `parts/ui-04c-makeup.js` | lipstick |
| `parts/ui-04d-eyes.js` | eyes, eyebrows, eyeshadow and eyeliner |
| `parts/ui-04e-nails.js` | nails and toenails |
| `parts/ui-04f-face.js` | blush, contour and highlighter; face details; facial hair |
| `parts/ui-04g-jewellery.js` | earrings, piercings, necklaces, navel jewellery, bracelets |
| `parts/ui-04h-gloves.js` | the Gloves card |
| `parts/ui-04i-wear.js` | belts, socks, scarves and shawls |
| `parts/ui-05-materials-skeleton.js` | reflections and relief maps, the dress-form stand, the figure, the x-ray skeleton |
| `parts/ui-06-pieces.js` | cloth textures, pieces as meshes, stitching, cutting table, cameras, labels |
| `parts/ui-06b-look.js` | the other garments of the look on the figure, each laid clear of the ones under it |
| `parts/ui-07-controls.js` | every panel and control |
| `parts/ui-07b-grab.js` | taking hold of the figure on the Pose page |
| `parts/ui-07c-handles.js` | handles on the Pose page |
| `parts/ui-07d-look.js` | the look on the page: choosing and taking off a garment, the bar of the garments worn |
| `parts/ui-07e-mannequins.js` | saved mannequins: what one holds, saving, opening, export and import, the lists on Home |
| `parts/ui-08-loop.js` | resizing, pose animation, the frame loop |
| `parts/ui-09b-document.js` | the instructions on the page: their gallery, saving, printing, picture export |
| `parts/ui-09d-pattern.js` | the page's order, and saving the pattern as PDF or DXF |
| `parts/ui-09c-picture.js` | generated pictures, with the local server |
| `parts/ui-09e-swatch.js` | a swatch of one fabric hanging in folds |
| `parts/ui-10-start.js` | start-up and URL parameters |

The `shared-*` files together are one `<script>`, and the `ui-*` files together are one `<script type="module">`. A part
is a slice of that script, not a module of its own: it cannot be loaded or syntax-checked alone, and the order matters.

## Making the files without a browser

The instructions and the pattern are made by the shared code from an *order*: the garment, the figure's measurements,
the fit, the cloths and the thread, as plain data (`SF.orderSpec`, in `parts/shared-13e-order.js`). The page makes its
files from its own order and the garment it has already built; `tools/pattern.mjs` builds the garment from an order in
Node, with the same code, and makes the same files byte for byte. It is for a server, or for files in bulk.

```bash
node tools/pattern.mjs floralsundress --paper=a4,a0 --out=out
node tools/pattern.mjs order.json --formats=pdf,dxf,md,json,html
```

An order is given by a garment's id (on the standard figure Woman M, or `--form=` another of the figures), or as a JSON
file: an order itself, or the JSON saved from **Finished → Export**, which carries the order it was made from
(`spec`, its numbers not rounded). What an order leaves out is the figure's and the garment's own. `--date=` sets the
date the DXF names, to make one again byte for byte. Another Node program can import `orderFiles(spec, options)` from it,
which returns the files as `{ name, bytes }`. A test checks that the order saved in the JSON makes the same DXF again.

## Google Analytics

The published site counts visits with Google Analytics (`G-2F6NE7JWTR`): the page loads it from a short script at the
top of `index.html`, the documentation from `docs/javascripts/analytics.js`. Both load it only when the address is
`neoneye.github.io` and the browser is not driven by a test or a script, so it stays off on localhost, with the local
server, in a page opened from disk, and in a copy published under another account. A custom domain would have to be
added to both checks.

## Search engines and link previews

Without `stage=` in the address the page opens on Home, whose text is part of `parts/body.html`, so search engines and
link previews read it without running the page. The head of `index.html` has the description, the canonical address
and the tags for a link preview (`og:` and `twitter:`). Beside it are `favicon.svg` (a dress form), `apple-touch-icon.png`
(the same at 180 px on a square background, made with `rsvg-convert`) and `og-image.jpg`, the picture in a link
preview: Home at 1200 × 630, rendered in headless Chrome from
`?still&g=bardotdress&hair=waves&backdrop=teal`. The documentation uses the same icons (`docs/images/`) and picture;
`overrides/main.html` adds the preview tags to its pages, and each page's `description:` comes from its front matter.

`sitemap.xml` beside `index.html` is the sitemap submitted to Google Search Console. It lists two others:
`sitemap-page.xml`, with the page's one address, and the documentation's own, which its build writes.
`BingSiteAuth.xml` shows Bing Webmaster Tools that the site is ours; it has to stay.
