/** Types for guide-items.mjs, which build-registry.mjs runs with plain Node. */
export type GuideFile = { path: string; type: "registry:file"; target: string; content: string }
export type GuideItem = { $schema: string; name: "agent-guide"; type: "registry:file"; title: string; description: string; files: GuideFile[] }
export const GUIDE_DIR: string
export const GUIDE_TARGET: string
export function buildGuideItem(options?: { dir?: string }): GuideItem
