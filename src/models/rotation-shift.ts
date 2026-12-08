import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shiftDetailsSchema, type ShiftDetails } from "./shift-details.js";
import { typeRotationShiftSchema, type TypeRotationShift } from "./type-rotation-shift.js";

export type RotationShift = {
  /** The Amazon Resource Names (ARNs) of the contacts who are part of the shift rotation. */
  contactIds?: string[];
  /** The time a shift rotation begins. */
  startTime: Date;
  /** The time a shift rotation ends. */
  endTime: Date;
  /** The type of shift rotation. */
  type?: TypeRotationShift;
  shiftDetails?: ShiftDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rotationShiftSchema: Schema<RotationShift> = s.object<RotationShift>(
  {
    contactIds: s.optional(s.array(s.string())),
    startTime: s.dateTime(),
    endTime: s.dateTime(),
    type: s.optional(s.lazy(() => typeRotationShiftSchema)),
    shiftDetails: s.optional(s.lazy(() => shiftDetailsSchema)),
    _keysMap: {
      contactIds: "ContactIds",
      startTime: "StartTime",
      endTime: "EndTime",
      type: "Type",
      shiftDetails: "ShiftDetails",
    },
  },
  { additionalProperties: s.json() },
);
