import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionInfoSchema, type RegionInfo } from "./region-info.js";

export type ReplicationSet = {
  /** The Amazon Resource Name (ARN) of the replication set. */
  arn?: string;
  /**
   * The map between each Amazon Web Services Region in your replication set and the KMS key that's
   * used to encrypt the data in that Region.
   */
  regionMap: Record<string, RegionInfo>;
  /**
   * The status of the replication set. If the replication set is still pending, you can't use
   * Incident Manager functionality.
   */
  status: string;
  /**
   * Determines if the replication set deletion protection is enabled or not. If deletion protection
   * is enabled, you can't delete the last Amazon Web Services Region in the replication set.
   */
  deletionProtected: boolean;
  /** When the replication set was created. */
  createdTime: string;
  /** Details about who created the replication set. */
  createdBy: string;
  /** When the replication set was last updated. */
  lastModifiedTime: string;
  /** Who last modified the replication set. */
  lastModifiedBy: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationSetSchema: Schema<ReplicationSet> = s.object<ReplicationSet>(
  {
    arn: s.optional(s.string()),
    regionMap: s.record(
      s.string(),
      s.lazy(() => regionInfoSchema),
    ),
    status: s.string(),
    deletionProtected: s.boolean(),
    createdTime: s.string(),
    createdBy: s.string(),
    lastModifiedTime: s.string(),
    lastModifiedBy: s.string(),
  },
  { additionalProperties: s.json() },
);
