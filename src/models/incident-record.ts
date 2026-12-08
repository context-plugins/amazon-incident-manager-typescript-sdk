import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { automationExecutionSchema, type AutomationExecution } from "./automation-execution.js";
import { chatChannelSchema, type ChatChannel } from "./chat-channel.js";
import { incidentRecordSourceSchema, type IncidentRecordSource } from "./incident-record-source.js";
import { notificationTargetItemSchema, type NotificationTargetItem } from "./notification-target-item.js";

export type IncidentRecord = {
  /** The Amazon Resource Name (ARN) of the incident record. */
  arn: string;
  /** The title of the incident. */
  title: string;
  /**
   * The summary of the incident. The summary is a brief synopsis of what occurred, what's currently
   * happening, and context of the incident.
   */
  summary?: string;
  /** The current status of the incident. */
  status: string;
  /**
   * The impact of the incident on customers and applications. Supported impact codes 1 - Critical 2
   * - High 3 - Medium 4 - Low 5 - No Impact
   */
  impact: number;
  /** The timestamp for when Incident Manager created the incident record. */
  creationTime: string;
  /** The timestamp for when the incident was resolved. This appears as a timeline event. */
  resolvedTime?: string;
  /** The timestamp for when the incident was most recently modified. */
  lastModifiedTime: string;
  /** Who modified the incident most recently. */
  lastModifiedBy: string;
  /** The runbook, or automation document, that's run at the beginning of the incident. */
  automationExecutions?: AutomationExecution[];
  incidentRecordSource: IncidentRecordSource;
  /**
   * The string Incident Manager uses to prevent duplicate incidents from being created by the same
   * incident in the same account.
   */
  dedupeString: string;
  /** Exactly one member is set. */
  chatChannel?: ChatChannel;
  /** The Amazon SNS targets that are notified when updates are made to an incident. */
  notificationTargets?: NotificationTargetItem[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const incidentRecordSchema: Schema<IncidentRecord> = s.object<IncidentRecord>(
  {
    arn: s.string(),
    title: s.string(),
    summary: s.optional(s.string()),
    status: s.string(),
    impact: s.int(),
    creationTime: s.string(),
    resolvedTime: s.optional(s.string()),
    lastModifiedTime: s.string(),
    lastModifiedBy: s.string(),
    automationExecutions: s.optional(s.array(s.lazy(() => automationExecutionSchema))),
    incidentRecordSource: incidentRecordSourceSchema,
    dedupeString: s.string(),
    chatChannel: s.optional(s.lazy(() => chatChannelSchema)),
    notificationTargets: s.optional(s.array(s.lazy(() => notificationTargetItemSchema))),
  },
  { additionalProperties: s.json() },
);
