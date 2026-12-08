import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { findingSummarySchema, type FindingSummary } from "./finding-summary.js";

export type ListIncidentFindingsOutput = {
  /**
   * A list of findings that represent deployments that might be the potential cause of the
   * incident.
   */
  findings: FindingSummary[];
  /**
   * The pagination token to use when requesting the next set of items. If there are no additional
   * items to return, the string is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIncidentFindingsOutputSchema: Schema<ListIncidentFindingsOutput> =
  s.object<ListIncidentFindingsOutput>(
    {
      findings: s.array(s.lazy(() => findingSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
