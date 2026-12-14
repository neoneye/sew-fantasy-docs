---
description: "A note on saving the dressed figure as a 3D model (GLB): what it would give, what it would lose, and how it could be done."
---

# Saving a 3D model (GLB): a note

Sew Fantasy saves pictures (Save image) and patterns (PDF and DXF), but not the 3D figure itself. This note weighs adding a **Save 3D model** that writes the figure and what it wears as one GLB file: the binary form of glTF 2.0, which Blender, Unreal, Unity, Godot, Three.js and most online viewers open. Nothing of it is built yet.

## How it would work

Three.js has a GLTF exporter among its add-ons (`three/addons/exporters/GLTFExporter.js`). It walks the scene and writes each mesh with its geometry, its material and its textures. The page could hand it the figure and the garment, as they are on the screen and in the pose chosen, and offer the file as a download. It needs no server, so it works on the static site.

- Each pattern piece would be a mesh of its own, named after its garment and its piece (`straightlegjeans / frontL`), and the body, the hair, the shoes and the accessories meshes of their own, so that a piece can be picked out, hidden or recoloured afterwards.
- Lengths in Sew Fantasy are in cm and glTF's are in metres, so the figure is scaled by 0.01 on the way out. Both have y up.
- The cloth's colour and its print are textures drawn on a canvas, repeated over the piece. The exporter writes the repeat as `KHR_texture_transform`, which the common viewers read.
- The button would go in Finished → Export, beside the patterns.

## What it gives

- **The model leaves the page.** It can be lit and rendered in Blender's Cycles, placed in a game engine's scene, or looked at in a viewer, at a quality and from angles the page does not offer.
- **It is a way into other tools.** A tool that fits clothes to characters, such as [charbaby](https://github.com/neoneye/charbaby), takes garments as meshes. Sew Fantasy's garments are drafted from pattern pieces, which such tools seldom have; their own clothes are mostly the body's skin pushed outwards.
- **It needs nothing new.** The exporter is part of Three.js, which the page loads already, and the page stays static.
- **It is cheap to start.** A first version, with what Three.js exports as it is, is a button and a few dozen lines.

## What it loses, or does not give

- **The model does not move.** Sew Fantasy poses the figure by building it again in the new pose, not by bending a skeleton; the skeleton in X-ray is drawn, not used. The file holds the figure in one pose, with no bones and no skin weights. To animate it, a rig has to be added afterwards, in Blender (Rigify, or an auto-rigger such as Mixamo's) or by a tool like charbaby, which copies skin weights from a rigged body onto a garment. Exporting in the T-pose would make that easier.
- **Much of what is drawn in shaders is lost.** Many of the page's materials are Three.js's own with code added to their shaders, and glTF has no place for that code. In a plain export these would come out as flat colour:
    - on every cloth: lustre, pile (velvet), the slant through which a sheer cloth shows its folds, and a lining of another colour;
    - the iris and pupil, the eyelashes and the eyebrows;
    - eyeshadow, eyeliner, blush, contour and lipstick;
    - nail polish, with its tips, glitter and sheer layers;
    - the nostrils and the navel's shadow;
    - short hair's strands, which the shader draws over a plain surface, and the fuzz over it and fur, which are layers of the same mesh that the shader shifts outwards.

    Each of these could be baked: drawn once into a texture over the mesh's own coordinates (the attributes the shaders already read) and exported as an ordinary colour map. That is the larger part of the work, and every new shader effect would need its bake too.
- **What is under the clothes stays.** The body is whole under the garment, and the thighs go a little into each other where they touch (on purpose, see [the figure's body](../how/body.md)). In a render that is unseen; in a game engine it costs triangles and may show through when the model moves. Faces hidden under opaque cloth could be left out of the file.
- **The cloth has no thickness.** Each piece is a single surface drawn from both sides (glTF's `doubleSided`). That is right for rendering, but a cloth simulator or a 3D printer wants a closed, thick shell.
- **The files are large.** The body and the cloth pieces are fine meshes, and the textures add to that; a dressed figure could be tens of MB. Meshopt or Draco compression would make it smaller, at the price of another add-on.
- **It is one more thing to keep working.** Every new garment, accessory or shader effect is one more thing that must also come out right in the file. A test that exports a few garments and checks the file (its meshes, names and size) would keep it honest.

## The steps, if it is done

1. A plain export: the figure and the garment as they are, with base colours and prints, and a list in the docs of what does not carry over.
2. Bakes for what matters most to the look: the cloths' lining colour and lustre, the eyes, the makeup and the nails.
3. Leaving out the body faces hidden under opaque cloth, and an option to export in the T-pose, ready for rigging.

A rig of Sew Fantasy's own, with bones and weights, would be a project of its own and is not part of this.
