import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { relatedItemSchema, type RelatedItem } from "./related-item.js";
import { triggerDetailsSchema, type TriggerDetails } from "./trigger-details.js";

export type StartIncidentRequest = {
  /** A token ensuring that the operation is called only once with the specified details. */
  clientToken?: string;
  /**
   * The Amazon Resource Name (ARN) of the response plan that pre-defines summary, chat channels,
   * Amazon SNS topics, runbooks, title, and impact of the incident.
   */
  responsePlanArn: string;
  /**
   * Provide a title for the incident. Providing a title overwrites the title provided by the
   * response plan.
   */
  title?: string;
  /**
   * Defines the impact to the customers. Providing an impact overwrites the impact provided by a
   * response plan. Supported impact codes 1 - Critical 2 - High 3 - Medium 4 - Low 5 - No Impact
   */
  impact?: number;
  triggerDetails?: TriggerDetails;
  /**
   * Add related items to the incident for other responders to use. Related items are Amazon Web
   * Services resources, external links, or files uploaded to an Amazon S3 bucket.
   */
  relatedItems?: RelatedItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startIncidentRequestSchema: Schema<StartIncidentRequest> = s.object<StartIncidentRequest>(
  {
    clientToken: s.optional(s.string()),
    responsePlanArn: s.string(),
    title: s.optional(s.string()),
    impact: s.optional(s.int()),
    triggerDetails: s.optional(s.lazy(() => triggerDetailsSchema)),
    relatedItems: s.optional(s.array(s.lazy(() => relatedItemSchema))),
  },
  { additionalProperties: s.json() },
);
