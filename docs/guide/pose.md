---
description: "The Pose page: preset poses, handles at the joints, and sliders for the mannequin's arms, hands, legs and head. The cut pieces never change with the pose."
---

# Pose

![The Pose page](../images/pose.jpg)

Preset poses, handles at the joints, and sliders for the arms, hands, legs and head. The cut pieces never change with the pose.

## Presets

Relaxed, Arms down, T-pose, Arms forward, Elbows bent, **Arms folded** (the forearms crossed in front of the chest, the left
one a little higher and further out, so they pass each other) and **Hands on knees** (standing, the palms resting on the front
of the thighs) and **Knee bent** (standing on the right leg, the left knee bent forwards and that foot resting on its toes a
little in front, the heel up). A preset sets every slider, so Relaxed also undoes a twist, a turned forearm, curled fingers or
a bent knee.

## Sliders

The sliders are in three groups.

- **Arms**: arm out from the body, arm forwards, **arm twist** (the arm turned about its own length, from −60° to 90°: with
  the elbow bent, the forearm swings in across the body or out to the side), elbow bend, and **forearm turn** (from palm down,
  −90°, to palm up, 90°). The twist grows down the upper arm from nothing at the shoulder, so a sleeve head stays on its
  armhole, and the forearm turn grows along the forearm; sleeves follow both.
  On a full figure an arm hanging close to the side rests against the hips instead of passing through them, so it hangs
  further out than **arm out** says: on Woman 3XL about 35° in Relaxed, which asks for 17°. An arm held forwards or bent
  at the elbow is left where it is put.
- **Hands**: **wrist bend** towards the palm (−60° to 70°; below zero it bends towards the back of the hand), **wrist bend
  towards the thumb** (−25° to 30°), **fingers curled** (from a flat hand, 0 %, through the resting hand, 20 %, to a fist,
  100 %) and **thumb and finger together**, which brings the tips of the thumb and the index finger together, as in a hand
  held in meditation. With the forearm turned palm up this makes the zen hand. The two finger sliders move in steps of 10 %;
  a hand in a new curl takes about a third of a second to build the first time.
- **Legs**: feet apart, **thigh forwards** (from −30°, the leg back, to 90°, the thigh level), **knee bend** (0° to 140°, the
  shin back) and **ankle, toes pointed** (from −30°, the toes up, to 50°). Each turns at its joint, spread over a few
  centimetres round it, so trouser legs and leggings bend with the knee, and skirts, dresses and coats go round a bent knee
  or over a raised thigh. Shoes and boots follow the foot: a knee boot bends at the knee, a heel tips with a pointed foot.

The figure stands on the lowest point of its feet. With one knee bent it stands on the straight leg; with both bent it comes
down onto its feet, so thighs forwards 60°, knees 90° and the ankles −30° make a crouch with the feet flat on the floor. With
the knees bent far back and the thighs straight down it rests on its knees and kneels, rather than going through the floor.
A long skirt that comes down with the figure lies on the floor instead of going through it. Randomize keeps the figure
standing: the thigh comes forwards at most 16°, the knee bends about twice as far, so the foot stays under the hip, and the
ankle keeps the foot nearly flat.

The robot's hand and the bones the x-ray shows bend and curl with the hand.

## Handles

**Handles** (on by default) draws the figure's bones as thin lines over it, with a handle at each joint, shown through the
garment. Pointing at a handle lights it and its limb; dragging it poses that part:

- the **elbow** swings the upper arm from the shoulder;
- the **wrist** moves the whole arm, with the twist and the elbow bend, so a hand can be drawn in across the chest;
- the **knuckles** bend the wrist and leave the arm where it is;
- the **knee** swings the thigh from the hip, out to the side and forwards;
- the **ankle** also bends the knee, so the foot can be lifted behind or in front;
- the handle at the **ball of the foot** points the toes;
- the handle **above the head** turns and nods it.

The shoulders, the hips and the neck are drawn but not dragged: they are where a limb turns. The handles are never in a saved
or exported picture.

**Animated** makes Randomize, Reset and the presets move the figure to the new pose over about 1.3 seconds instead of
jumping to it. The figure and the garment are rebuilt for every in-between pose (about 30 to 50 ms a step for most garments,
about 130 ms for the swimwear), so the move is timed by the clock and shows fewer steps on a slow machine. Touching a
slider stops it.

## Taking hold of the figure

An arm, a leg or the head can be dragged with the pointer to pose it; a drag anywhere else turns the view as before. The pointer
shows a hand over what can be taken hold of. Dragging only sets the sliders above, to the values that bring the point taken hold
of nearest to the pointer, so a pose made by hand is saved and shared like any other.

- **An arm** taken by the upper arm swings from the shoulder. Taken by the forearm or the heel of the hand, it also bends at the
  elbow and twists, so a hand can be drawn in to the chest, folded across it or raised overhead. Taken from the middle of the
  palm out to the fingertips, only the wrist bends. A wrist or hand is easy to miss, so a press within a few pixels of an
  arm takes hold of it too.
- **A leg** taken by the thigh swings from the hip, out to the side and forwards. Taken by the shin, the ankle or a boot's
  shaft, the knee bends too; taken by the foot or a shoe, the ankle bends. A bent leg is taken hold of where it is drawn.
- **The head** turns and nods about the top of the neck. It moves less than the point under the pointer would, so a small drag
  gives a small turn.

With **Left and right separately** off, the other side follows, as it does with the sliders. A garment that takes long to
draft in a new pose (more than about 150 ms, as some coats and jackets still do) is left off while dragging and drawn again in
the new pose when the figure is let go; the others follow the drag.

A pose never changes how a garment is cut. Each piece keeps the pattern it has at rest, and for a pose only how it is worn is
worked out again, so a coat follows a new pose in about a fifth of a second (before, it took up to two seconds).

## Left and right separately

Poses are symmetric by default. **Left and right separately** gives each side its own sliders: arm out, arm forwards, arm
twist, elbow bend, forearm turn, both wrist bends, the two finger sliders, feet apart, thigh forwards, knee bend and the
ankle. Left and right are the figure's own.
With the legs swung out by different amounts the figure stands on the lower foot and the other is lifted. Randomize then draws
each side on its own; Reset and the presets set both sides alike, except Arms folded and Knee bent, which pose each side on
its own.
Turning it off makes the right side mirror the left again.
