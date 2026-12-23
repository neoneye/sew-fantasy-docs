---
description: "How Sew Fantasy builds the mannequin's body from its measurements: the torso sections, shoulders, neck, legs and arms."
---

# The figure's body

## The shoulders

From the shoulder tip the body's width runs in a straight slope up to the neck, which rises steeply out of it, and the
section there is an ellipse instead of the torso's boxy one, so the top of the torso is a dome: round from the side as
well as from the front. The corner at the shoulder point is rounded with a soft minimum. Sleeveless garments (dress,
swimsuit, bikini) are fitted to that shape. The dress and the swimsuit end in a corner on the upper chest and on the
shoulder blade, and a separate strap, bartacked at each end, runs flat over the shoulder between them; the shirt keeps a
fuller envelope so its sleeve head clears the top of the arm. The close sleeves of catsuits, long-sleeve swimsuits and
the wrap tee are kept outside the body as worn (`headOver`): where the tube of the arm would run inside the shoulder,
the sleeve lies on the bodice's own surface instead.

Where the arm leaves the torso the two are one shape with a rounded join, in any pose (`parts/shared-01b-shoulder.js`):
the skin is a smooth minimum of the distance to the torso and the distance to the arm, and both meshes are moved on to
it and shaded by it. The join is widest where the two surfaces meet at a right angle and closes to nothing where they
face each other, so a hanging arm does not grow on to the side. Cloth without a sleeve is lifted with the join. On a
side with a sleeve the plain shoulder is kept under it. The wider the chest, the further down the arm the join lies.

An arm hanging close to the side rests against it (`makeArms` in `parts/shared-01-body.js`). It is swung out, never in,
until from halfway down it to the wrist, between the armpit and the crotch, it sinks into the side by no more than
1.5 cm, the flesh of the two giving a little. Without this, a full figure's arms hung through the hips, and a coat with
room over them hid the arms and the sleeves. An arm held forwards or bent at the elbow by more than about 34° is left
alone. The resting pose the patterns are drafted on is moved the same way, so a sleeve is drafted on the arm where it
hangs. In Relaxed, Woman 3XL's arms hang out about 35° and the large man's 22°; the slim figures are as posed.

## Muscle, belly and soft folds

`formAt` in `parts/shared-01-body.js` says how far the skin stands out over the plain section at an angle and a height: the
belly, the flanks, the back and the chest. The sections at the bust, waist and hips are solved with it in place, so the tape
girths stay as asked. It is part of the section that every garment is drafted on. `hollow` holds what cloth spans, such as the
furrow of the spine and the hollows round the collarbones, and is on the figure alone.

## The lower body

The fold under each cheek is an arc: highest at the cleft, lowest under the middle of the cheek, and up again towards the
side (`foldUp`), with a hollow under it along the same arc (`tuck`).


Each side of the lower body is one surface: the thigh, whose ring opens out into half of the hip section over the 6 cm
above the crotch line. The inside of each thigh swells in to the centre line just below the crotch, so the gap between
the legs ends in an arch and the crotch has length from front to back. Legs swing out from the hip as rigid limbs for
the stance; the swing fades out over a few centimetres round the crotch, and the lift of the outer thigh is spread down
the leg so the hip does not fold into a ledge. Trousers and shorts are drafted on the same construction with ease, and
swimwear carries on under the body: 10 cm of cloth from the front and from the back, down to where the thighs part and
then under, meet in the crotch seam. Above the crotch line the strip where the two sides lie together starts from the
front and back ends of the crotch, so the lower belly and the cleft stay smooth, as on a shop mannequin.

Skirts, dresses and coats hang from the torso and know nothing about the stance, so with the feet apart they are pushed
out, level by level, to a band stretched round both posed legs: over the thighs and straight across between them. This
is a geometric stand-in for cloth being pulled taut, not a cloth simulation: a narrow skirt simply widens (in life it
would stop the stride), the flat pattern is unchanged, and feet can show under a floor-length hem.
