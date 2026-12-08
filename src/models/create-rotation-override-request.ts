import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRotationOverrideRequest = {
  /** The Amazon Resource Name (ARN) of the rotation to create an override for. */
  rotationId: string;
  /**
   * The Amazon Resource Names (ARNs) of the contacts to replace those in the current on-call
   * rotation with. If you want to include any current team members in the override shift, you must
   * include their ARNs in the new contact ID list.
   */
  newContactIds: string[];
  /** The date and time when the override goes into effect. */
  startTime: Date;
  /** The date and time when the override ends. */
  endTime: Date;
  /** A token that ensures that the operation is called only once with the specified details. */
  idempotencyToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createRotationOverrideRequestSchema: Schema<CreateRotationOverrideRequest> =
  s.object<CreateRotationOverrideRequest>(
    {
      rotationId: s.string(),
      newContactIds: s.array(s.string()),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      idempotencyToken: s.optional(s.string()),
      _keysMap: {
        rotationId: "RotationId",
        newContactIds: "NewContactIds",
        startTime: "StartTime",
        endTime: "EndTime",
        idempotencyToken: "IdempotencyToken",
      },
    },
    { additionalProperties: s.json() },
  );
