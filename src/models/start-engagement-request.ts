import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartEngagementRequest = {
  /** The Amazon Resource Name (ARN) of the contact being engaged. */
  contactId: string;
  /** The user that started the engagement. */
  sender: string;
  /**
   * The secure subject of the message that was sent to the contact. Use this field for engagements
   * to VOICE or EMAIL.
   */
  subject: string;
  /**
   * The secure content of the message that was sent to the contact. Use this field for engagements
   * to VOICE or EMAIL.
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
  /** The ARN of the incident that the engagement is part of. */
  incidentId?: string;
  /** A token ensuring that the operation is called only once with the specified details. */
  idempotencyToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startEngagementRequestSchema: Schema<StartEngagementRequest> = s.object<StartEngagementRequest>(
  {
    contactId: s.string(),
    sender: s.string(),
    subject: s.string(),
    content: s.string(),
    publicSubject: s.optional(s.string()),
    publicContent: s.optional(s.string()),
    incidentId: s.optional(s.string()),
    idempotencyToken: s.optional(s.string()),
    _keysMap: {
      contactId: "ContactId",
      sender: "Sender",
      subject: "Subject",
      content: "Content",
      publicSubject: "PublicSubject",
      publicContent: "PublicContent",
      incidentId: "IncidentId",
      idempotencyToken: "IdempotencyToken",
    },
  },
  { additionalProperties: s.json() },
);
