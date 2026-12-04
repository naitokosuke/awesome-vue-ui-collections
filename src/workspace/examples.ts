/**
 * The example apps, each built by every library: `/examples/<example>/<lib>/`.
 * Plain data (no Vue), so vite.config.ts can list the routes to build from it.
 */
export const EXAMPLES = [
  {
    id: "todos",
    name: "Todos",
    description: "A Notion-like task database with table, board, list and calendar views.",
  },
] as const;

export type Example = (typeof EXAMPLES)[number];
export type ExampleId = Example["id"];
