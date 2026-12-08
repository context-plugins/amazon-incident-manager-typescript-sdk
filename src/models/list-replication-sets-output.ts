import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListReplicationSetsOutput = {
  /** The Amazon Resource Name (ARN) of the list replication set. */
  replicationSetArns: string[];
  /**
   * The pagination token to use when requesting the next set of items. If there are no additional
   * items to return, the string is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listReplicationSetsOutputSchema: Schema<ListReplicationSetsOutput> =
  s.object<ListReplicationSetsOutput>(
    {
      replicationSetArns: s.array(s.string()),
      nextToken: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
