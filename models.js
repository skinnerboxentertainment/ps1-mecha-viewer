// The models this viewer offers. Each entry is one GLB; `baked` is the one-mesh form of the same animation.
// Everything here uses the model's own walk and idle, written by the build script. No third-party animation data.
export const MODELS = [
  { tip: ['Walk', 'The mecha\'s own walk cycle on its 15-bone rig.', 'Blocks: 67 solid parts, each parented to one bone. Press Baked for the one-mesh form.'],
    key: 'walking', label: 'Walk', file: 'models/mk2_own_blocks.glb', clip: 'walk', baked: 'models/mk2_skill.glb' },
  { tip: ['Idle', 'Standing and breathing, with a slow look round.', 'The calmest test: parts should rest without sliding through each other.'],
    key: 'idle', label: 'Idle', file: 'models/mk2_own_blocks.glb', clip: 'idle', baked: 'models/mk2_skill.glb' },
  { tip: ['Ultra 4096', 'The same model with its texture repainted at 4096 px and smooth colour, filtered instead of pixelated.', 'A 9 MB file, so it takes a moment to load. Same geometry: sharper, not more detailed.'],
    key: 'ultra', label: 'Ultra 4096', file: 'models/mk2_ultra.glb', clip: 'walk', smooth: true },
];
