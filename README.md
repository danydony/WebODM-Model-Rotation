# Model Rotation Utility

This folder contains the Node.js script used to convert WebODM's Z-up GLB export to a Y-up model that renders correctly in `<model-viewer>`.

## Prerequisites

- Node.js 18+
- Project dependencies installed (`npm install`). The script relies on:
  - `@gltf-transform/core`
  - `@gltf-transform/extensions`
  - `draco3dgltf`
  - `gl-matrix`

## Usage

```
node tools/model-rotation/rotate-model.mjs <input.glb> <output.glb>
```

Example (used in this project):

```
node tools/model-rotation/rotate-model.mjs public/mapping/odm_model.glb public/mapping/odm_model_yup.glb
```

The script:

1. Registers the Draco mesh compression decoder so compressed WebODM exports can be read.
2. Wraps every scene in a helper node rotated −90° around the X-axis to convert Z-up to Y-up.
3. Writes a new GLB with the baked orientation so it can be loaded without runtime hacks.

After generating the Y-up model, update any references (e.g. in `src/App.tsx`) to point at the new file.
