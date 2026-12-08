import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responsePlanSummarySchema, type ResponsePlanSummary } from "./response-plan-summary.js";

export type ListResponsePlansOutput = {
  /** Details of each response plan. */
  responsePlanSummaries: ResponsePlanSummary[];
  /**
   * The pagination token to use when requesting the next set of items. If there are no additional
   * items to return, the string is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResponsePlansOutputSchema: Schema<ListResponsePlansOutput> =
  s.object<ListResponsePlansOutput>(
    {
      responsePlanSummaries: s.array(s.lazy(() => responsePlanSummarySchema)),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
