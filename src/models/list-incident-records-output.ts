import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { incidentRecordSummarySchema, type IncidentRecordSummary } from "./incident-record-summary.js";

export type ListIncidentRecordsOutput = {
  /** The details of each listed incident record. */
  incidentRecordSummaries: IncidentRecordSummary[];
  /**
   * The pagination token to use when requesting the next set of items. If there are no additional
   * items to return, the string is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIncidentRecordsOutputSchema: Schema<ListIncidentRecordsOutput> =
  s.object<ListIncidentRecordsOutput>(
    {
      incidentRecordSummaries: s.array(s.lazy(() => incidentRecordSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
