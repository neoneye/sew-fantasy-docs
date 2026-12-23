---
description: "The Model page: set the mannequin's height, chest, waist, hip, shoulders, legs and arms, and give it a head, bust and a skin finish."
---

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

**Upper arm, round the biceps** is the girth of the upper arm, taped at its fullest, about a quarter of the way from the
shoulder joint to the wrist. A figure starts with the upper arm that goes with its chest (Woman 27.5 cm, Man 29.5, Woman
3XL 41.5, Man 3XL 41), or with its own where one is published (Arnold Schwarzenegger 56). Moved, it changes the arm
above the elbow: fully over the upper arm, by half at the shoulder joint, less and less down the forearm and not at the
wrist, so a heavy arm is heavy where arms are. It is its own measurement: it stays where it is when the chest changes.
Sleeves are drafted round it, so a fuller arm gets a wider sleeve. The Model stage labels it on the figure's right arm;
in a link it is `&upperArm=34`.

There are also [figures after people's published measurements](people.md).

## Muscle and fat

Two people with the same chest, waist and hips can look quite different. Three sliders say where the flesh is; none of them
changes those three girths, and the clothes are drafted over the result.

- **Muscle** (`&muscle=80`): the chest and the broad muscle of the back stand out, the furrow of the spine and the line down
  the belly get deeper, and near the top of the range the stomach muscles show.
- **Belly, flat to round** (`&belly=60`): how far the belly stands out in front.
- **Softness** (`&soft=70`): folds where the body bends: over the hip bones, across the back under the shoulder blades, and in
  front of the armpits.

Each starting figure has its own values: Man has some muscle, the two 3XL figures a belly and soft folds.

## Your own measurements

A mannequin with your own body: type what the tape measure says, in centimetres. The first eight are the sliders at the top
of the page. The other eight are neck, back from nape to waist, forearm, wrist, thigh halfway down, knee, calf and ankle;
point at one to read where the tape goes. A field left empty follows from the others, and shows in grey what it comes to.
A number too large or too small for the figure is brought to the nearest that works. **Reset** goes back to the starting
figure.

The measurements are kept in this browser and sent nowhere. In a link they are `neckG`, `backLen`, `forearmG`, `wristG`,
`thighG`, `kneeG`, `calfG` and `ankleG`; anybody who gets such a link can read them.

Tape snugly, not tightly, over thin clothes, and stand as you usually do. Chest, waist and hips matter most, then height and
inside leg. Then set the three sliders above by eye, in front of a mirror.

## Head

The head is sculpted like a shop mannequin's: hollow eye sockets without eyes, a nose with two nostrils under it, closed lips, a jaw and two plain
ears. The Head card shapes it with 21 sliders: size, skull width, depth, crown and base, jaw and chin, brow, eye sockets and
their spacing, cheekbones, nose length, projection and width, mouth position, width and lip fullness, ear size and angle,
and how far the head blends into the neck.

## Legs and bust

The Legs card shapes the buttocks with seven sliders: how far they stand out, how far apart their fullest points are (as a
share of the hip width), their height, the width of each cheek, how far the fullness reaches up towards the waist and down
to the fold under them, and the depth of the cleft. They take their room from the rest of the hips, so the hip girth stays
as measured. "Front of the crotch: fullness" gives the front of the crotch a man's shape, from 0 (none, as on the
woman) to 3; the men have about 1. With it his thighs meet lower in front, under the fullness, and close-cut garments
such as briefs, swimwear and trousers go over it. Posed, the legs swing round it and it stays where it is. Randomize
leaves it as the figure has it. The card also sets the gap between the thighs (as a share of the hip width) and the thigh, knee, calf and ankle
girths. **Thigh** widens the thigh outwards, its inside kept where it is; **Thigh: fat on the inside** (0 to 6 cm) swells
the inside of the thigh in towards the other one instead, most over the upper third of the thigh and gone by the crotch
and the knee. Standing, full thighs then touch and press together; with the feet apart the swelling shows round. Trousers
and other garments over it are cut wider on the inside for it, and the thigh girth shown under the sliders grows with it. Seven more sliders shape the bust: projection, spacing, height, width, fullness above and below, and the rib
cage under the bust as a share of the bust girth.

## Skin

The mannequin's finish, as shop mannequins come and not as real skin: matt ivory, four flesh tones, white, grey, gloss
black, chrome, gold, rose gold, brushed bronze and gunmetal, with a colour and sliders for gloss, metal, reflections of the
studio and clear lacquer (`&skin=chrome` in a link).
