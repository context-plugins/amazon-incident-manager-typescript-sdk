import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AddRegionAction = {
  /** The Amazon Web Services Region name to add to the replication set. */
  regionName: string;
  /** The KMS key ID to use to encrypt your replication set. */
  sseKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addRegionActionSchema: Schema<AddRegionAction> = s.object<AddRegionAction>(
  {
    regionName: s.string(),
    sseKmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
