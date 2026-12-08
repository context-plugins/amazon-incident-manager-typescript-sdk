import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListRotationOverridesRequest = {
  /** The Amazon Resource Name (ARN) of the rotation to retrieve information about. */
  rotationId: string;
  /** The date and time for the beginning of a time range for listing overrides. */
  startTime: Date;
  /** The date and time for the end of a time range for listing overrides. */
  endTime: Date;
  /** A token to start the list. Use this token to get the next set of results. */
  nextToken?: string;
  /**
   * The maximum number of items to return for this call. The call also returns a token that you can
   * specify in a subsequent call to get the next set of results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listRotationOverridesRequestSchema: Schema<ListRotationOverridesRequest> =
  s.object<ListRotationOverridesRequest>(
    {
      rotationId: s.string(),
      startTime: s.dateTime(),
      endTime: s.dateTime(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        rotationId: "RotationId",
        startTime: "StartTime",
        endTime: "EndTime",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
