import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationSetSchema, type ReplicationSet } from "./replication-set.js";

export type GetReplicationSetOutput = {
  replicationSet: ReplicationSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getReplicationSetOutputSchema: Schema<GetReplicationSetOutput> =
  s.object<GetReplicationSetOutput>(
    {
      replicationSet: replicationSetSchema,
    },
    { additionalProperties: s.json() },
  );
