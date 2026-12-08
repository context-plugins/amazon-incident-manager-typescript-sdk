import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetRotationOverrideResult = {
  /** The Amazon Resource Name (ARN) of the override to an on-call rotation. */
  rotationOverrideId?: string;
  /** The Amazon Resource Name (ARN) of the on-call rotation that was overridden. */
  rotationArn?: string;
  /**
   * The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call
   * rotation.
   */
  newContactIds?: string[];
  /** The date and time when the override goes into effect. */
  startTime?: Date;
  /** The date and time when the override ends. */
  endTime?: Date;
  /** The date and time when the override was created. */
  createTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getRotationOverrideResultSchema: Schema<GetRotationOverrideResult> =
  s.object<GetRotationOverrideResult>(
    {
      rotationOverrideId: s.optional(s.string()),
      rotationArn: s.optional(s.string()),
      newContactIds: s.optional(s.array(s.string())),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      createTime: s.optional(s.dateTime()),
      _keysMap: {
        rotationOverrideId: "RotationOverrideId",
        rotationArn: "RotationArn",
        newContactIds: "NewContactIds",
        startTime: "StartTime",
        endTime: "EndTime",
        createTime: "CreateTime",
      },
    },
    { additionalProperties: s.json() },
  );
