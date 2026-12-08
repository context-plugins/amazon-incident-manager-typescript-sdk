import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConflictException = {
  message: string;
  /** The identifier of the requested resource */
  resourceIdentifier?: string;
  /** The resource type */
  resourceType?: string;
  /** If present in the output, the operation can be retried after this time */
  retryAfter?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conflictExceptionSchema: Schema<ConflictException> = s.object<ConflictException>(
  {
    message: s.string(),
    resourceIdentifier: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    retryAfter: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
