import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FindingSummary = {
  /** The ID of the finding. */
  id: string;
  /** The timestamp for when the finding was last updated. */
  lastModifiedTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const findingSummarySchema: Schema<FindingSummary> = s.object<FindingSummary>(
  {
    id: s.string(),
    lastModifiedTime: s.string(),
  },
  { additionalProperties: s.json() },
);
