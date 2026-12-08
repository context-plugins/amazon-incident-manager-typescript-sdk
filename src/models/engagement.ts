import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Engagement = {
  /** The Amazon Resource Name (ARN) of the engagement. */
  engagementArn: string;
  /** The ARN of the escalation plan or contact that Incident Manager is engaging. */
  contactArn: string;
  /** The user that started the engagement. */
  sender: string;
  /** The ARN of the incident that's engaging the contact. */
  incidentId?: string;
  /** The time that the engagement began. */
  startTime?: Date;
  /** The time that the engagement ended. */
  stopTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const engagementSchema: Schema<Engagement> = s.object<Engagement>(
  {
    engagementArn: s.string(),
    contactArn: s.string(),
    sender: s.string(),
    incidentId: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    stopTime: s.optional(s.dateTime()),
    _keysMap: {
      engagementArn: "EngagementArn",
      contactArn: "ContactArn",
      sender: "Sender",
      incidentId: "IncidentId",
      startTime: "StartTime",
      stopTime: "StopTime",
    },
  },
  { additionalProperties: s.json() },
);
