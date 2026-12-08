import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  updateReplicationSetActionSchema,
  type UpdateReplicationSetAction,
} from "./update-replication-set-action.js";

export type UpdateReplicationSetRequest = {
  /** The Amazon Resource Name (ARN) of the replication set you're updating. */
  arn: string;
  /** An action to add or delete a Region. */
  actions: UpdateReplicationSetAction[];
  /** A token that ensures that the operation is called only once with the specified details. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateReplicationSetRequestSchema: Schema<UpdateReplicationSetRequest> =
  s.object<UpdateReplicationSetRequest>(
    {
      arn: s.string(),
      actions: s.array(s.lazy(() => updateReplicationSetActionSchema)),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
