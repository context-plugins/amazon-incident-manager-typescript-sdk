import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteRegionAction = {
  /** The name of the Amazon Web Services Region you're deleting from the replication set. */
  regionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteRegionActionSchema: Schema<DeleteRegionAction> = s.object<DeleteRegionAction>(
  {
    regionName: s.string(),
  },
  { additionalProperties: s.json() },
);
