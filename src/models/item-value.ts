import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { pagerDutyIncidentDetailSchema, type PagerDutyIncidentDetail } from "./pager-duty-incident-detail.js";

/** Exactly one member is set. */
export type ItemValue = {
  /**
   * The Amazon Resource Name (ARN) of the related item, if the related item is an Amazon resource.
   */
  arn?: string;
  /** The URL, if the related item is a non-Amazon Web Services resource. */
  url?: string;
  /** The metric definition, if the related item is a metric in Amazon CloudWatch. */
  metricDefinition?: string;
  pagerDutyIncidentDetail?: PagerDutyIncidentDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemValueSchema: Schema<ItemValue> = s.object<ItemValue>(
  {
    arn: s.optional(s.string()),
    url: s.optional(s.string()),
    metricDefinition: s.optional(s.string()),
    pagerDutyIncidentDetail: s.optional(s.lazy(() => pagerDutyIncidentDetailSchema)),
  },
  { additionalProperties: s.json() },
);
