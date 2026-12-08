import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegionMapInputValue = {
  /** The KMS key used to encrypt the data in your replication set. */
  sseKmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionMapInputValueSchema: Schema<RegionMapInputValue> = s.object<RegionMapInputValue>(
  {
    sseKmsKeyId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
