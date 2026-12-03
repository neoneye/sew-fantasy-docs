---
description: "Sewing instructions for any garment in Sew Fantasy, with its pattern pieces and every step, to print or save as HTML, Markdown or JSON."
---

# Sewing instructions

![The instructions for a dress](../images/export.jpg)

**Finished → Export** is a document with the instructions for making the chosen garment, written to be more detailed
than a typical pattern's. It can be printed, saved as a stand-alone HTML file, saved as Markdown, or saved as JSON for
another program to read. It holds:

- an overview: level, number of pieces, steps and machines, cloth to buy, total length of stitching, thread, and
  estimated cutting and sewing time;
- a self-audit that everything else in the document follows from. One validation engine (`SF.audit`, in the shared code)
  checks every pair of edges that is sewn together, every collar and hood against its neckline, and every zip against
  the stitching that holds it. Each check gets one of five verdicts: pass, ease, warning (a stretch cloth sewn to one
  that does not stretch), unverified (the model has nothing to compare, which is never counted as a pass) or fault. The
  document opens with the result: ready to cut, review first, or hold. A step with a fault is marked blocked and says
  what to correct before its instructions apply. How much a seam may ease follows the cloth: 2.5 % where nothing
  stretches, 8 % round a sleeve head, and up to 10 % in stretch cloth. A step that sets several zips has each of them
  checked on its own, against the rows of stitching nearest to it;
- a meaning audit (`SF.undrafted`): a step's words can call for a part that has no pattern piece (a facing, a pocket
  bag, a lining, a gusset). A step can give such parts by size (`parts` on an operation; a facing along a stitched edge
  is sized from that edge), and they are listed under the cutting table and counted in the leather to buy. One that
  nobody has sized is an unverified check;
- edge coverage (`SF.coverage`): passing seams are not enough, so every edge of every piece must also have something
  done to it: sewn to another edge, hemmed, elasticated, closed, stitched down, caught in a seam, the fold or the ends
  of a doubled band, a pocket mouth, or declared free (metal mesh). An edge with none of these is "not assigned" and
  keeps the garment from being ready. The report writes what becomes of each edge beside it. A waistband, collar, cuff
  or welt is stitched on by one edge; the edge it is sewn to is worked out (`SF.bandJoins`) and checked like any other
  seam, and the step says how the band is closed, folded and attached;
- corrections the generator makes itself, each listed in the audit as "Corrected". Seams are trued (`SF.trueSeams`): two
  edges that are sewn together are one line on the body, but each is unrolled flat with its own piece, and where they
  came out more than 2.5 % and 1 cm apart both are brought to their mean length. Where a sleeve head is more than 6 %
  longer than its armhole, the armhole is re-cut to leave 3 % of ease. A collar or hood is redrafted to the length of
  the neckline it is sewn to. Only the flat pieces change; the picture shows the garment as first drawn;
- an audit sweep (`SF.auditSweep`, run by the tests): every garment on the four standard figures, 488 builds. None is
  held and no edge is left unassigned (before truing, 30 were held; when coverage was first run, 611 edges on 102
  garments had no construction). About a quarter are "review", mostly for a zip whose opening the model does not draft.
  A second test breaks garments on purpose (a seam 10 % too long, a collar 30 % too long, the hem step removed, the
  waistband step removed) and checks each is caught;
- the figure it is drafted for (measurements and heights from the floor) and every option with its value, default and
  range;
- a gallery of the garment in six poses;
- what to buy: each different cloth in the garment with its own cutting plan, length to buy and weight (leather by area
  of skin, a piece the size of a hand as a remnant); thread, zips, buttons, elastic, interfacing; the tools, and what to
  do before cutting, chosen for every cloth used: needles, pins or clips, washing, and matching stripes;
- a cutting plan for each cloth, a cutting table, and every piece to one scale with cutting line, stitching line and
  grain line, and the length of each of its edges;
- each factory machine with what does the same job at home;
- every sewing step: a drawing of the pieces with the edges to sew drawn heavy, which edge joins which with both lengths
  (and how much to ease when they differ), where to stitch and how far from the edge, how much stitching, thread and
  time it takes, how to do it, and what to check before going on. The how-to is written from the step's own numbers and
  for its machine: an overlocked seam is not backtacked or pressed open, a hem names its depth, elastic is given cut
  lengths;
- finishing and fitting, care, and a glossary.

The times and thread amounts are estimates from the length of stitching; the total sewing time is the sum of the times
given at the steps. The document says of itself that it comes from a simplified model that nobody has sewn.
