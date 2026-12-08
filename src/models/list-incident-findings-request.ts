import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIncidentFindingsRequest = {
  /**
   * The Amazon Resource Name (ARN) of the incident for which you want to view associated findings.
   */
  incidentRecordArn: string;
  /** The maximum number of findings to retrieve per call. */
  maxResults?: number;
  /**
   * The pagination token for the next set of items to return. (You received this token from a
   * previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIncidentFindingsRequestSchema: Schema<ListIncidentFindingsRequest> =
  s.object<ListIncidentFindingsRequest>(
    {
      incidentRecordArn: s.string(),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
