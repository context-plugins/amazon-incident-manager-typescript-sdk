import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateDeletionProtectionRequest = {
  /** The Amazon Resource Name (ARN) of the replication set to update. */
  arn: string;
  /** Specifies if deletion protection is turned on or off in your account. */
  deletionProtected: boolean;
  /** A token that ensures that the operation is called only once with the specified details. */
  clientToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDeletionProtectionRequestSchema: Schema<UpdateDeletionProtectionRequest> =
  s.object<UpdateDeletionProtectionRequest>(
    {
      arn: s.string(),
      deletionProtected: s.boolean(),
      clientToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
