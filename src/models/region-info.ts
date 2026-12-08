import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegionInfo = {
  /** The ID of the KMS key used to encrypt the data in this Amazon Web Services Region. */
  sseKmsKeyId?: string;
  /** The status of the Amazon Web Services Region in the replication set. */
  status: string;
  /** Information displayed about the status of the Amazon Web Services Region. */
  statusMessage?: string;
  /**
   * The timestamp for when Incident Manager updated the status of the Amazon Web Services Region.
   */
  statusUpdateDateTime: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionInfoSchema: Schema<RegionInfo> = s.object<RegionInfo>(
  {
    sseKmsKeyId: s.optional(s.string()),
    status: s.string(),
    statusMessage: s.optional(s.string()),
    statusUpdateDateTime: s.string(),
  },
  { additionalProperties: s.json() },
);
