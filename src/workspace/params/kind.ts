import { defineParamParser, miss } from "vue-router/experimental";
import { type Kind, KINDS } from "../../libs/types";

/** `/examples/<kind>/…`: one of KINDS, anything else doesn't match the route. */
export const parser = defineParamParser<Kind>({
  get: (value) => (KINDS.includes(value as Kind) ? (value as Kind) : miss(`"${value}" is not a library kind`)),
  set: (kind) => kind,
});
