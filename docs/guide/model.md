# Model

![The Model page: the mannequin with measuring tapes and its sliders](../images/model.jpg)

A mannequin with sliders for height, chest, waist, hip, shoulder width, inside leg and arm length. The torso sections are
solved so that the tape girths equal the slider values.

## The garment on the figure

The page shows the chosen garment on the figure, not a bare mannequin. Moving any slider redrafts the garment for the new
body and redraws it at once, so the effect of a measurement on the cut can be seen without leaving the page. The checkbox
**Show the chosen garment on the figure** takes it off again, to see the body and the measuring tapes alone (`&dress=0` in a
link).

## Starting figures

Two choices pick the starting figure: Woman or Man, and Medium or Large (Large is the 3XL row of the size table). The
bust/chest, waist and hip girths are rows of the EN 13402-3 body-dimension tables as printed on Wikipedia (women: bust 92 /
waist 76 / hip 100 and 140 / 124 / 142; men: chest 100 / waist 88 and 138 / 126); the heights are EN 13402 design heights.

Arm length runs straight from the shoulder point (the top of the shoulder) to the wrist. The standard's men's figures (65
and 67) are taped over a bent elbow, so the men here have 62 and 64.5, which gives an arm span a little over the height, as
people have. The men's table has no hip column, so the men's hips, like every shoulder width, inside leg and shape slider,
are this page's own proportions. The ASTM tables (D5585, D6240, D6960) are paywalled and were not used.

There are also [figures after people's published measurements](people.md).

## Head

The head is sculpted like a shop mannequin's: hollow eye sockets without eyes, a nose, closed lips, a jaw and two plain
ears. The Head card shapes it with 21 sliders: size, skull width, depth, crown and base, jaw and chin, brow, eye sockets and
their spacing, cheekbones, nose length, projection and width, mouth position, width and lip fullness, ear size and angle,
and how far the head blends into the neck.

## Hands

Three ways to draw them:

- **Ellipsoids**: plain mitts.
- **Ball joints**: a palm, four fingers and a thumb, each bone a separate piece with a ball at every joint, like an artist's
  wooden hand (`&hands=jointed` in a link).
- **Natural**: one smooth surface from the forearm to the fingertips (`&hands=natural`).

## Hair

The figure is hairless or has one of four styles: two-tone long, black curls, brown waves and a blonde slicked-back bun.
Two colours are used as one colour, split at the parting, on the tips or as streaks. Sliders set length, curl and volume.

The hair is worn loose, or slicked back into a bun (`&haircut=slick`): combed flat from the hairline with a parting in front
and wound into a knot low on the back of the head, where Length sets the size of the knot and Volume how far the hair stands
off the scalp.

Hair hangs under gravity, lies on the head, neck and shoulders, and is tucked away under a hood. Like the shoes, it is worn,
not cut or sewn.

## Legs and bust

The Legs card sets the buttocks, the gap between the thighs (as a share of the hip width) and the thigh, knee, calf and
ankle girths. Seven more sliders shape the bust: projection, spacing, height, width, fullness above and below, and the rib
cage under the bust as a share of the bust girth.

## Skin

The mannequin's finish, as shop mannequins come and not as real skin: matt ivory, four flesh tones, white, grey, gloss
black, chrome, gold, rose gold, brushed bronze and gunmetal, with a colour and sliders for gloss, metal, reflections of the
studio and clear lacquer (`&skin=chrome` in a link).
