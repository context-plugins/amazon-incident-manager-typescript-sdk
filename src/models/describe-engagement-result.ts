import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEngagementResult = {
  /** The ARN of the escalation plan or contacts involved in the engagement. */
  contactArn: string;
  /** The ARN of the engagement. */
  engagementArn: string;
  /** The user that started the engagement. */
  sender: string;
  /**
   * The secure subject of the message that was sent to the contact. Use this field for engagements
   * to VOICE and EMAIL.
   */
  subject: string;
  /**
   * The secure content of the message that was sent to the contact. Use this field for engagements
   * to VOICE and EMAIL.
   */
  content: string;
  /**
   * The insecure subject of the message that was sent to the contact. Use this field for
   * engagements to SMS.
   */
  publicSubject?: string;
  /**
   * The insecure content of the message that was sent to the contact. Use this field for
   * engagements to SMS.
   */
  publicContent?: string;
  /** The ARN of the incident in which the engagement occurred. */
  incidentId?: string;
  /** The time that the engagement started. */
  startTime?: Date;
  /** The time that the engagement ended. */
  stopTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEngagementResultSchema: Schema<DescribeEngagementResult> =
  s.object<DescribeEngagementResult>(
    {
      contactArn: s.string(),
      engagementArn: s.string(),
      sender: s.string(),
      subject: s.string(),
      content: s.string(),
      publicSubject: s.optional(s.string()),
      publicContent: s.optional(s.string()),
      incidentId: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      stopTime: s.optional(s.dateTime()),
      _keysMap: {
        contactArn: "ContactArn",
        engagementArn: "EngagementArn",
        sender: "Sender",
        subject: "Subject",
        content: "Content",
        publicSubject: "PublicSubject",
        publicContent: "PublicContent",
        incidentId: "IncidentId",
        startTime: "StartTime",
        stopTime: "StopTime",
      },
    },
    { additionalProperties: s.json() },
  );
