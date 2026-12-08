import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { timeRangeSchema, type TimeRange } from "./time-range.js";

export type ListEngagementsRequest = {
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** The maximum number of engagements per page of results. */
  maxResults?: number;
  /** The Amazon Resource Name (ARN) of the incident you're listing engagements for. */
  incidentId?: string;
  timeRangeValue?: TimeRange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEngagementsRequestSchema: Schema<ListEngagementsRequest> = s.object<ListEngagementsRequest>(
  {
    nextToken: s.optional(s.string()),
    maxResults: s.optional(s.int()),
    incidentId: s.optional(s.string()),
    timeRangeValue: s.optional(s.lazy(() => timeRangeSchema)),
    _keysMap: {
      nextToken: "NextToken",
      maxResults: "MaxResults",
      incidentId: "IncidentId",
      timeRangeValue: "TimeRangeValue",
    },
  },
  { additionalProperties: s.json() },
);
