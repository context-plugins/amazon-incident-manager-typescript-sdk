import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { handOffTimeSchema, type HandOffTime } from "./hand-off-time.js";

export type CoverageTime = {
  start?: HandOffTime;
  end?: HandOffTime;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageTimeSchema: Schema<CoverageTime> = s.object<CoverageTime>(
  {
    start: s.optional(s.lazy(() => handOffTimeSchema)),
    end: s.optional(s.lazy(() => handOffTimeSchema)),
    _keysMap: {
      start: "Start",
      end: "End",
    },
  },
  { additionalProperties: s.json() },
);
