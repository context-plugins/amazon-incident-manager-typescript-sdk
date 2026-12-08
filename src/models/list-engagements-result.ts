import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engagementSchema, type Engagement } from "./engagement.js";

export type ListEngagementsResult = {
  /** The pagination token to continue to the next page of results. */
  nextToken?: string;
  /** A list of each engagement that occurred during the specified time range of an incident. */
  engagements: Engagement[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listEngagementsResultSchema: Schema<ListEngagementsResult> = s.object<ListEngagementsResult>(
  {
    nextToken: s.optional(s.string()),
    engagements: s.array(s.lazy(() => engagementSchema)),
    _keysMap: {
      nextToken: "NextToken",
      engagements: "Engagements",
    },
  },
  { additionalProperties: s.json() },
);
