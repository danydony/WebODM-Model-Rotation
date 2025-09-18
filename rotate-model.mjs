#!/usr/bin/env node

import { NodeIO } from '@gltf-transform/core';
import { KHRDracoMeshCompression } from '@gltf-transform/extensions';
import { quat } from 'gl-matrix';
import draco3d from 'draco3dgltf';

const [, , inputPath, outputPath] = process.argv;

if (!inputPath || !outputPath) {
  console.error('Usage: node scripts/rotate-model.mjs <input> <output>');
  process.exit(1);
}

try {
  const io = new NodeIO()
    .registerExtensions([KHRDracoMeshCompression])
    .registerDependencies({
      'draco3d.decoder': await draco3d.createDecoderModule(),
      'draco3d.encoder': await draco3d.createEncoderModule()
    });
  const document = await io.read(inputPath);

  const angleRad = (-90 * Math.PI) / 180;
  const rotationQuat = quat.create();
  quat.setAxisAngle(rotationQuat, [1, 0, 0], angleRad);

  const root = document.getRoot();
  for (const scene of root.listScenes()) {
    const wrapper = document.createNode('ZUpToYUp');
    wrapper.setRotation(rotationQuat);

    const children = [...scene.listChildren()];
    children.forEach((child) => {
      wrapper.addChild(child);
    });

    scene.listChildren().forEach((child) => scene.removeChild(child));
    scene.addChild(wrapper);
  }

  await io.write(outputPath, document);
  console.log(`Wrote rotated model to ${outputPath}`);
} catch (error) {
  console.error('Failed to rotate model:', error);
  process.exit(1);
}
