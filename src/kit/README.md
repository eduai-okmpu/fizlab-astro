# kit/

Shared code for interactive labs: the lab contract (`types.ts`) and, later,
common pieces such as a Canvas 2D stage, units and number formatting,
graphs, sliders and result export. Every lab imports from here instead of
copying code, so a fix in `kit/` reaches all labs at once.
