import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stageSchema, type Stage } from "./stage.js";

export type Plan = {
  /**
   * A list of stages that the escalation plan or engagement plan uses to engage contacts and
   * contact methods.
   */
  stages?: Stage[];
  /** The Amazon Resource Names (ARNs) of the on-call rotations associated with the plan. */
  rotationIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const planSchema: Schema<Plan> = s.object<Plan>(
  {
    stages: s.optional(s.array(s.lazy(() => stageSchema))),
    rotationIds: s.optional(s.array(s.string())),
    _keysMap: {
      stages: "Stages",
      rotationIds: "RotationIds",
    },
  },
  { additionalProperties: s.json() },
);
