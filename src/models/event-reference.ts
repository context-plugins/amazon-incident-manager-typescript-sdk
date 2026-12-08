import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type EventReference = {
  /**
   * The Amazon Resource Name (ARN) of an Amazon Web Services resource referenced in a
   * TimelineEvent.
   */
  resource?: string;
  /** The ID of a RelatedItem referenced in a TimelineEvent. */
  relatedItemId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventReferenceSchema: Schema<EventReference> = s.object<EventReference>(
  {
    resource: s.optional(s.string()),
    relatedItemId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
