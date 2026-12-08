import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TriggerDetails = {
  /**
   * Identifies the service that sourced the event. All events sourced from within Amazon Web
   * Services begin with "aws." Customer-generated events can have any value here, as long as it
   * doesn't begin with "aws." We recommend the use of Java package-name style reverse domain-name
   * strings.
   */
  source: string;
  /** The Amazon Resource Name (ARN) of the source that detected the incident. */
  triggerArn?: string;
  /** The timestamp for when the incident was detected. */
  timestamp: string;
  /**
   * Raw data passed from either Amazon EventBridge, Amazon CloudWatch, or Incident Manager when an
   * incident is created.
   */
  rawData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const triggerDetailsSchema: Schema<TriggerDetails> = s.object<TriggerDetails>(
  {
    source: s.string(),
    triggerArn: s.optional(s.string()),
    timestamp: s.string(),
    rawData: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
