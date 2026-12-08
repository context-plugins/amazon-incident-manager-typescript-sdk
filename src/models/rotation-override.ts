import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RotationOverride = {
  /** The Amazon Resource Name (ARN) of the override to an on-call rotation. */
  rotationOverrideId: string;
  /**
   * The Amazon Resource Names (ARNs) of the contacts assigned to the override of the on-call
   * rotation.
   */
  newContactIds: string[];
  /** The time a rotation override begins. */
  startTime: Date;
  /** The time a rotation override ends. */
  endTime: Date;
  /** The time a rotation override was created. */
  createTime: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotationOverrideSchema: Schema<RotationOverride> = s.object<RotationOverride>(
  {
    rotationOverrideId: s.string(),
    newContactIds: s.array(s.string()),
    startTime: s.dateTime(),
    endTime: s.dateTime(),
    createTime: s.dateTime(),
    _keysMap: {
      rotationOverrideId: "RotationOverrideId",
      newContactIds: "NewContactIds",
      startTime: "StartTime",
      endTime: "EndTime",
      createTime: "CreateTime",
    },
  },
  { additionalProperties: s.json() },
);
