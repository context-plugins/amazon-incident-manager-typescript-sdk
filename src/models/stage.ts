import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { targetSchema, type Target } from "./target.js";

export type Stage = {
  /**
   * The time to wait until beginning the next stage. The duration can only be set to 0 if a target
   * is specified.
   */
  durationInMinutes: number;
  /** The contacts or contact methods that the escalation plan or engagement plan is engaging. */
  targets: Target[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stageSchema: Schema<Stage> = s.object<Stage>(
  {
    durationInMinutes: s.int(),
    targets: s.array(s.lazy(() => targetSchema)),
    _keysMap: {
      durationInMinutes: "DurationInMinutes",
      targets: "Targets",
    },
  },
  { additionalProperties: s.json() },
);
