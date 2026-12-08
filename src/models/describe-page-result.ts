import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePageResult = {
  /** The Amazon Resource Name (ARN) of the engagement to a contact channel. */
  pageArn: string;
  /** The ARN of the engagement that engaged the contact channel. */
  engagementArn: string;
  /** The ARN of the contact that was engaged. */
  contactArn: string;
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
  /** The ARN of the incident that engaged the contact channel. */
  incidentId?: string;
  /** The time the engagement was sent to the contact channel. */
  sentTime?: Date;
  /** The time that the contact channel acknowledged the engagement. */
  readTime?: Date;
  /** The time that the contact channel received the engagement. */
  deliveryTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePageResultSchema: Schema<DescribePageResult> = s.object<DescribePageResult>(
  {
    pageArn: s.string(),
    engagementArn: s.string(),
    contactArn: s.string(),
    sender: s.string(),
    subject: s.string(),
    content: s.string(),
    publicSubject: s.optional(s.string()),
    publicContent: s.optional(s.string()),
    incidentId: s.optional(s.string()),
    sentTime: s.optional(s.dateTime()),
    readTime: s.optional(s.dateTime()),
    deliveryTime: s.optional(s.dateTime()),
    _keysMap: {
      pageArn: "PageArn",
      engagementArn: "EngagementArn",
      contactArn: "ContactArn",
      sender: "Sender",
      subject: "Subject",
      content: "Content",
      publicSubject: "PublicSubject",
      publicContent: "PublicContent",
      incidentId: "IncidentId",
      sentTime: "SentTime",
      readTime: "ReadTime",
      deliveryTime: "DeliveryTime",
    },
  },
  { additionalProperties: s.json() },
);
