import { defineParamParser, miss } from "vue-router/experimental";
import { type Example, EXAMPLES } from "../examples";

/** `/examples/<example>/…`: one of EXAMPLES, by id; anything else doesn't match the route. */
export const parser = defineParamParser<Example>({
  get: (id) => EXAMPLES.find((example) => example.id === id) ?? miss(`"${id}" is not an example`),
  set: (example) => example.id,
});
