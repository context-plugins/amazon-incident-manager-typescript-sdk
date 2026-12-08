import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemsUpdateSchema, type RelatedItemsUpdate } from "./related-items-update.js";

export type UpdateRelatedItemsRequest = {
  /**
   * A token that ensures that a client calls the operation only once with the specified details.
   */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the incident record that contains the related items that you
   * update.
   */
  incidentRecordArn: string;
  /** Exactly one member is set. */
  relatedItemsUpdate: RelatedItemsUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRelatedItemsRequestSchema: Schema<UpdateRelatedItemsRequest> =
  s.object<UpdateRelatedItemsRequest>(
    {
      clientToken: s.optional(s.string()),
      incidentRecordArn: s.string(),
      relatedItemsUpdate: relatedItemsUpdateSchema,
    },
    { additionalProperties: s.json() },
  );
