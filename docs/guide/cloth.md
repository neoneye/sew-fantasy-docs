---
description: "The Cloth page: draw a garment at random in the Lab, browse them all by category, and change cloth, print and fit on the cutting table."
---

# Cloth

Three subtabs: **Lab** draws a garment at random, **Categories** lists them all, and **Customize** is the cutting table.

## Lab

![The Lab with a grey check tiered dress](../images/lab.jpg)

**Randomize** (or the space bar) picks what the figure wears. With **All** lit in the bar over the view (as it is at
first), it makes a new outfit: a garment from the whole catalogue, then what it needs to dress the figure (a bottom for a
top, a top for a bottom, a dress or a top and a bottom under a coat), and now and then a jacket or coat over it all. With
one garment of the look lit instead, it changes only that one, for another worn in the same place (see
[Wearing a look](look.md)). Each garment starts from its design and is changed as far as four sliders let it:

- **Temperature**: how far each change goes and how likely it is. At 0 there are none. At 1 every fit slider lands anywhere
  in its range and every piece may get its own random fabric. In between, each slider moves that share of the way to a
  random value, options, cloth, print and thread are re-drawn with that probability, and the colour is mixed that far
  towards a random one. Separate fabrics for the pieces become likelier as its square.
- **Mutations, at most**: how many things may differ from the design. A fit setting, the cloth, the print, the colour, the
  thread and the fabric of one piece (or of a pair) each count as one. At the far right there is no limit.
- **Fabrics, at most**: how many fabrics the garment may be made of, told apart by cloth, print and colour; zips do not
  count. A garment that needs more by design is passed over, and once the number is reached a piece can only take a fabric
  that is already there. At the far right there is no limit.
- **Incompatible fabrics**: how badly a cloth may suit the garment. At 0 only its usual cloths are drawn. Further right come
  cloths of another weight or transparency, then ones that stretch too little or are the wrong kind for its seams, and at 1
  any cloth.

Below the sliders stand the garment's name and a list of what was changed. The settings are remembered.

After each Randomize the mannequin says what it thinks. A caption beside it names what the outfit is for, and the mannequin
has a remark about it, some of them on what it is wearing. It moves its head to go with the remark; the pose it was given
comes back on leaving the Lab. There are 64 occasions, and the caption counts how many of them have come up (kept in this browser).
Nowhere else on the page does the mannequin speak.

## Categories

![Categories: products and textures as a list of groups](../images/categories.jpg)

The garments grouped by what they are (swimsuits, dresses, jackets…) and by what they are made of (denim, sequins, lace,
snake and crocodile…). A group opens to its garments, a garment of several cloths is in several groups, and the groups of the
chosen garment are marked. The left and right arrow keys step through the group the garment was picked from, wrapping round
at the ends.

## Customize

![Customize: the cutting table, and the swimsuit on the figure beside it](../images/customize.jpg)

The pattern pieces lie on a cutting table as a marker: grain arrows, cutting line, stitch line. Click a piece to give it its
own cloth, print or colour. Beside the table stands the figure wearing the garment (on a narrow screen it is below). Both are
drawn from the same pieces, so every change shows on the figure at once. Each part is turned and zoomed by itself. A chosen
piece is tinted on the table only; on the figure it keeps its true colour.

The fit card has the garment's own sliders and options (zip position and the like), with **Randomize** and **Reset**. The
fabric card has:

- **Randomize**: one cloth, print and colour for the whole garment.
- **Randomize each piece**: a different one for every piece. About half the time the print is plain, so the cloth itself
  shows; a print that has its own ground colour, such as zebra, keeps it.
- **Randomize, sides alike**: every piece its own, but the left and the right one of a pair share it.

All cloths and prints are in [a list](../garments/cloths.md).
