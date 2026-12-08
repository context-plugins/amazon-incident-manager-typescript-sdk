import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Page = {
  /** The Amazon Resource Name (ARN) of the page to the contact channel. */
  pageArn: string;
  /** The ARN of the engagement that this page is part of. */
  engagementArn: string;
  /** The ARN of the contact that Incident Manager is engaging. */
  contactArn: string;
  /** The user that started the engagement. */
  sender: string;
  /** The ARN of the incident that's engaging the contact channel. */
  incidentId?: string;
  /** The time that Incident Manager engaged the contact channel. */
  sentTime?: Date;
  /** The time the message was delivered to the contact channel. */
  deliveryTime?: Date;
  /** The time that the contact channel acknowledged engagement. */
  readTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pageSchema: Schema<Page> = s.object<Page>(
  {
    pageArn: s.string(),
    engagementArn: s.string(),
    contactArn: s.string(),
    sender: s.string(),
    incidentId: s.optional(s.string()),
    sentTime: s.optional(s.dateTime()),
    deliveryTime: s.optional(s.dateTime()),
    readTime: s.optional(s.dateTime()),
    _keysMap: {
      pageArn: "PageArn",
      engagementArn: "EngagementArn",
      contactArn: "ContactArn",
      sender: "Sender",
      incidentId: "IncidentId",
      sentTime: "SentTime",
      deliveryTime: "DeliveryTime",
      readTime: "ReadTime",
    },
  },
  { additionalProperties: s.json() },
);
