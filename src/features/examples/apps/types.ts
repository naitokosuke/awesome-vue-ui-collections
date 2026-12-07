/** An example app, one folder in src/features/examples/apps: `meta.ts` exports this, `index.vue` is the app. */
export interface ExampleMeta {
  /** Its path segment, `/examples/<id>/`, and its folder's name. */
  id: string;
  name: string;
  /** Its place among the examples, ascending. */
  order: number;
  /** What the app is, in one sentence: shown in its link preview (src/app/social.ts). */
  summary: string;
}
