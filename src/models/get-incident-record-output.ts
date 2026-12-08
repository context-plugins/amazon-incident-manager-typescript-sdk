import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incidentRecordSchema, type IncidentRecord } from "./incident-record.js";

export type GetIncidentRecordOutput = {
  incidentRecord: IncidentRecord;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getIncidentRecordOutputSchema: Schema<GetIncidentRecordOutput> =
  s.object<GetIncidentRecordOutput>(
    {
      incidentRecord: incidentRecordSchema,
    },
    { additionalProperties: s.json() },
  );
