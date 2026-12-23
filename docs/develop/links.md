---
description: "The parameters of a Sew Fantasy link: the page, garment, figure, pose, hair, shoes, cloth and colour it opens with."
---

# Links

Everything after the `?` in the page's address picks what it opens with. For example:

<https://neoneye.github.io/sew-fantasy/?stage=finished&g=bardotdress&hair=waves&backdrop=teal>

## What to show

| Parameter | Values |
|---|---|
| `stage` | `studio`, `model`, `pose`, `accessories`, `cloth`, `finished`; without it, or with anything else, the page opens on Home |
| `tab` | with `stage=cloth`: `categories`, `customize`; with `stage=finished`: `sew`, `export`, `picture` (with the local server) |
| `g` | the garment's id, from [the list](../garments/index.md) |
| `form` | `w`, `m` (medium woman, man), `wl`, `ml` (large), `monroe`, `currin`, `campbell`, `arnold`, `dabe`, `wadlow` |
| `shoe` | from [the list of shoes](../guide/shoes.md) |
| `hat` | a hat or face cover, from [the list of headwear](../guide/shoes.md#headwear) |
| `glasses` | from [the list of glasses](../guide/shoes.md#glasses) |
| `eyes` | from [the list of eyes](../guide/shoes.md#eyes) |
| `eyec` | the iris colour, six hex digits without `#`; without it the eyes' own colour |
| `brows` | from [the list of eyebrows](../guide/shoes.md#eyebrows) |
| `browc` | the eyebrows' colour, six hex digits |
| `shadow` | from [the list of eyeshadows](../guide/shoes.md#makeup-eyeshadow) |
| `shadowc` | the eyeshadow's colour on the lid, six hex digits |
| `liner` | from [the list of eyeliners](../guide/shoes.md#makeup-eyeliner) |
| `linerc` | the eyeliner's colour, six hex digits |
| `nails` | the polish, from [the list of nails](../guide/shoes.md#nails) |
| `nailc` | the polish's colour, six hex digits |
| `nailshape` | `round`, `square`, `squoval`, `oval` (without it), `almond`, `stiletto`, `coffin` |
| `naillen` | the nails' length past the fingertip in mm, 0 to 30 (without it 3) |
| `toenails` | the toenails' polish, from [the list of nails](../guide/shoes.md#nails) |
| `toenailc` | the toenail polish's colour, six hex digits |
| `toenailshape` | as `nailshape`; without it `square` |
| `toenaillen` | the big toe's nail past the toe in mm, 0 to 15 (without it 1) |
| `lips` | from [the list of lipsticks](../guide/shoes.md#makeup-lipstick) |
| `lipc` | the lipstick's shade, six hex digits without `#` (`lipc=2a9d8f`); without it the lipstick's own colour |
| `cheeks` | blush and contour, from [the list](../guide/shoes.md#makeup-blush-and-contour) |
| `cheekc` | its colour, six hex digits |
| `details` | from [the list of face details](../guide/shoes.md#face-details) |
| `detailc` | its colour, six hex digits |
| `beard` | from [the list of facial hair](../guide/shoes.md#facial-hair) |
| `beardc` | its colour, six hex digits |
| `earrings` | from [the list of earrings](../guide/shoes.md#earrings) |
| `earringc` | their colour, six hex digits |
| `piercings` | from [the list of piercings](../guide/shoes.md#piercings) |
| `piercingc` | their colour, six hex digits |
| `necklace` | from [the list of necklaces](../guide/shoes.md#necklace) |
| `necklacec` | its colour, six hex digits |
| `navel` | from [the list of navel jewellery](../guide/shoes.md#navel) |
| `navelc` | its colour, six hex digits |
| `bracelet` | from [the list of bracelets](../guide/shoes.md#bracelet) |
| `braceletc` | its colour, six hex digits |
| `braceleton` | `left` (without it), `right`, `both` |
| `gloves` | from [the list of gloves](../guide/shoes.md#gloves) |
| `glovec` | their colour, six hex digits |
| `belt` | from [the list of belts](../guide/shoes.md#belt) |
| `beltc` | its colour, six hex digits |
| `socks` | from [the list of socks](../guide/shoes.md#socks) |
| `sockc` | their colour, six hex digits |
| `scarf` | from [the list of scarves and shawls](../guide/shoes.md#scarf-and-shawl) |
| `scarfc` | its colour, six hex digits |
| `hair` | `none`, or a style from [the hair tables](../guide/shoes.md#hair): `twotone`, `curls`, `waves`, `slick`, `shag80s`, `ivy60s`, `mop60s`, `afro70s`, `flattop80s`, `mullet80s`, `slick80s`, and the styles of 1850 to 1980 and of punk and goth (`bandeaux1850s` … `bunches1990s`) |
| `haircut` | `loose`, `shag`, `slick`, `ivy`, `moptop`, `afro`, `flattop`, `mullet`, `slickback`, and the cuts of 1850 to 1980 and of punk and goth, each given in [the hair tables](../guide/shoes.md#hair) (`bandeaux` … `bunches`) |
| `hairlen`, `haircurl`, `hairvol` | the Hair sliders: length 3 to 75, curl and volume 0 to 100 (%) |
| `hairmix` | how the two colours are used: `one`, `split` (at the parting), `tips`, `streaks` |
| `skin` | `ivory`, `fair`, `tan`, `brown`, `deep`, `white`, `grey`, `black`, `chrome`, `gold`, `rose`, `bronze`, `gunmetal` |
| `backdrop` | `none` (the plain studio, without it), `charcoal`, `greybrown`, `cloud`, `slate`, `teal`, `midnight`, `blush`, `canvas`, `oxblood`, `rose`, `seventies`, `portrait`, `tiedye`, `velvet`, `medallion`, `bouquet`, `regency`, `stage`, `haze`; see [the Studio page](../guide/studio.md) |
| `dress` | `0` takes the garment off on the Model page |
| `mode` | `stand` shows it on a dress form |
| `xray` | `robot` for the robot mannequin, anything else for the skeleton |
| `cloth`, `print`, `colour` | ids from [the list of cloths](../garments/cloths.md); the colour as `RRGGBB` |
| `zip` | `0`, `1`, `2`: none, front, back, for garments with a Zip option |

A measurement or a pose is set by its key: `armOut`, `armFwd`, `elbow`, `stance`, `headTurn`, `headNod` and, for the
figure's right side alone, `armOutR`, `armFwdR`, `elbowR`, `stanceR`. A garment's fit sliders are set by theirs.

The figure's build is `muscle`, `belly` and `soft`, each 0 to 100. The measurements of
[Your own measurements](../guide/model.md#your-own-measurements) are `neckG`, `backLen`, `forearmG`, `wristG`, `thighG`, `kneeG`,
`calfG` and `ankleG`, in cm.

## For screenshots and reviews

| Parameter | What it does |
|---|---|
| `still` | renders one settled frame, and leaves out what is saved in the browser |
| `bare` | hides the header and the panel |
| `op`, `t` | on Sew: the operation (from 0) and how far it has come (0 to 1) |
| `cyc` | on Sew, with `still`: the machine's cycle, such as `6.55` |
| `az`, `el`, `zoom`, `ty` | with `still`: the camera's angle, height, distance and target |
| `rot` | turns the figure, in radians |
| `sel` | the selected piece |

`window.__sf` exposes the state and a `tick`/`render` pair.
