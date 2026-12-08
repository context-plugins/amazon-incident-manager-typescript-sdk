import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { regionMapInputValueSchema, type RegionMapInputValue } from "./region-map-input-value.js";

export type CreateReplicationSetRequest = {
  /**
   * The Regions that Incident Manager replicates your data to. You can have up to three Regions in
   * your replication set.
   */
  regions: Record<string, RegionMapInputValue>;
  /** A token that ensures that the operation is called only once with the specified details. */
  clientToken?: string;
  /** A list of tags to add to the replication set. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplicationSetRequestSchema: Schema<CreateReplicationSetRequest> =
  s.object<CreateReplicationSetRequest>(
    {
      regions: s.record(
        s.string(),
        s.lazy(() => regionMapInputValueSchema),
      ),
      clientToken: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
