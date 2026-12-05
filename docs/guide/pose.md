---
description: "The Pose page: preset poses and sliders for the mannequin's arms, elbows, feet and head. The cut pieces never change with the pose."
---

# Pose

![The Pose page](../images/pose.jpg)

Preset poses, and sliders for the arms, elbows, feet and head. The cut pieces never change with the pose.

**Animated** makes Randomize, Reset and the presets move the figure to the new pose over about 1.3 seconds instead of
jumping to it. The figure and the garment are rebuilt for every in-between pose (about 30 to 50 ms a step for most garments,
about 130 ms for the swimwear), so the move is timed by the clock and shows fewer steps on a slow machine. Touching a
slider stops it.

## Taking hold of the figure

An arm, a leg or the head can be dragged with the pointer to pose it; a drag anywhere else turns the view as before. The pointer
shows a hand over what can be taken hold of. Dragging only sets the sliders above, to the values that bring the point taken hold
of nearest to the pointer, so a pose made by hand is saved and shared like any other.

- **An arm** taken by the upper arm swings from the shoulder. Taken by the forearm or the hand, it also bends at the elbow, so a
  hand can be drawn in to the chest or raised overhead. A wrist or hand is easy to miss, so a press within a few pixels of an
  arm takes hold of it too.
- **A leg** or a shoe swings out from the hip (foot out).
- **The head** turns and nods about the top of the neck. It moves less than the point under the pointer would, so a small drag
  gives a small turn.

With **Left and right separately** off, the other side follows, as it does with the sliders. A garment that takes long to
draft in a new pose (more than about 150 ms, as some coats and jackets still do) is left off while dragging and drawn again in
the new pose when the figure is let go; the others follow the drag.

A pose never changes how a garment is cut. Each piece keeps the pattern it has at rest, and for a pose only how it is worn is
worked out again, so a coat follows a new pose in about a fifth of a second (before, it took up to two seconds).

## Left and right separately

Poses are symmetric by default. **Left and right separately** gives each side its own sliders: arm out, arm forwards, elbow
bend and foot out. Left and right are the figure's own. With the legs swung out by different amounts the figure stands on the
lower foot and the other is lifted. Randomize then draws each side on its own; Reset and the presets set both sides alike.
Turning it off makes the right side mirror the left again.
