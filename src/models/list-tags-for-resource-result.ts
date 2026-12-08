import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsForResourceResult = {
  /** The tags related to the contact or escalation plan. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResultSchema: Schema<ListTagsForResourceResult> =
  s.object<ListTagsForResourceResult>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
