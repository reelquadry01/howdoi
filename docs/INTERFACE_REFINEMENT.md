# Interface refinement — December 2026
- Fix next/font bindings: Libre Franklin for interface/body, Newsreader for editorial display, Courier Prime for monospaced data. Existing fonts only.
- Refine the pine, paper, mint and gold palette; add distinct neutral, warning and input-boundary tokens. Status text accompanies colour.
- Shared page, field, panel, action card, status, KPI and button styles. Six tools and letter composer use these primitives; home and tools directory have responsive grids.
- Header desktop navigation switches later to avoid crowding; translation remains available from the menu or footer. Existing routes retained.
- Letter display uses conventional document typography instead of the editorial display face.
- Calculated contrast for selected token pairs: ink/paper 14.17:1; ink-soft/paper 6.26:1; pine/paper 9.72:1; amber-warn/amber-bg 6.07:1; danger/danger-bg 6.57:1; pine-dark/mint-soft 12.22:1; control/#ffffff 3.81:1; #ffffff/pine 10.36:1.
- Added regression tests. No rendered-browser screenshots, Lighthouse run, production build, full accessibility audit or CI suite execution in this connector environment; device and keyboard checks remain required.
