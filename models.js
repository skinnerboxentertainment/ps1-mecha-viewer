// The models this viewer offers. Each entry is one GLB; `baked` is the one-mesh form of the same animation.
// Each entry is one GLB. The three "blocks" files are 67 solid objects parented to bones (no skinning) playing a Mixamo
// animation; "Skill walk" is the skinned one-bone-per-vertex export with the ps1-lowpoly skill's own walk and idle.
export const MODELS = [
  { tip: ['Walk', 'Mixamo\'s "Walking" on the mecha, 32 frames, arms held wide so they clear the hips.', 'Blocks: 67 solid parts, each parented to one bone. Press Baked for the one-mesh form.'], key: 'walking', label: 'Walk', file: 'models/mk2_walking.glb', baked: 'models/mk2_walking_baked.glb' },
  { tip: ['Run', 'Mixamo\'s "Running", 20 frames.', 'The knees fold far enough that thigh and shin armour overlap; that is the armour\'s limit, not a bug in the viewer.'], key: 'running', label: 'Run', file: 'models/mk2_running.glb', baked: 'models/mk2_running_baked.glb' },
  { tip: ['Idle', 'Mixamo\'s "Breathing Idle", 299 frames (about 12 seconds).', 'The calmest test: parts should rest without sliding through each other.'], key: 'idle', label: 'Idle', file: 'models/mk2_idle.glb', baked: 'models/mk2_idle_baked.glb' },
  { tip: ['Skill walk', 'The walk that the ps1-lowpoly skill writes itself, on the model\'s own 15-bone rig.', 'One skinned mesh, one bone per vertex. No Mixamo involved.'], key: 'skill', label: 'Skill walk', file: 'models/mk2_skill.glb', clip: 'walk' },
  { tip: ['Ultra 4096', 'The same model with its texture repainted at 4096 px and smooth colour, filtered instead of pixelated.', 'A 9 MB file, so it takes a moment to load. Same geometry: sharper, not more detailed.'], key: 'ultra', label: 'Ultra 4096', file: 'models/mk2_ultra.glb', clip: 'walk', smooth: true },   // same model, texture painted at 8x
];
