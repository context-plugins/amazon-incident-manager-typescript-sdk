import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { chatChannelSchema, type ChatChannel } from "./chat-channel.js";
import { integrationSchema, type Integration } from "./integration.js";
import { notificationTargetItemSchema, type NotificationTargetItem } from "./notification-target-item.js";

export type UpdateResponsePlanRequest = {
  /** A token ensuring that the operation is called only once with the specified details. */
  clientToken?: string;
  /** The Amazon Resource Name (ARN) of the response plan. */
  arn: string;
  /** The long format name of the response plan. The display name can't contain spaces. */
  displayName?: string;
  /** The short format name of the incident. The title can't contain spaces. */
  incidentTemplateTitle?: string;
  /**
   * Defines the impact to the customers. Providing an impact overwrites the impact provided by a
   * response plan. Supported impact codes 1 - Critical 2 - High 3 - Medium 4 - Low 5 - No Impact
   */
  incidentTemplateImpact?: number;
  /**
   * A brief summary of the incident. This typically contains what has happened, what's currently
   * happening, and next steps.
   */
  incidentTemplateSummary?: string;
  /**
   * The string Incident Manager uses to prevent duplicate incidents from being created by the same
   * incident in the same account.
   */
  incidentTemplateDedupeString?: string;
  /** The Amazon SNS targets that are notified when updates are made to an incident. */
  incidentTemplateNotificationTargets?: NotificationTargetItem[];
  /** Exactly one member is set. */
  chatChannel?: ChatChannel;
  /**
   * The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan
   * engages during an incident.
   */
  engagements?: string[];
  /** The actions that this response plan takes at the beginning of an incident. */
  actions?: Action[];
  /**
   * Tags to assign to the template. When the StartIncident API action is called, Incident Manager
   * assigns the tags specified in the template to the incident. To call this action, you must also
   * have permission to call the TagResource API action for the incident record resource.
   */
  incidentTemplateTags?: Record<string, string>;
  /** Information about third-party services integrated into the response plan. */
  integrations?: Integration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateResponsePlanRequestSchema: Schema<UpdateResponsePlanRequest> =
  s.object<UpdateResponsePlanRequest>(
    {
      clientToken: s.optional(s.string()),
      arn: s.string(),
      displayName: s.optional(s.string()),
      incidentTemplateTitle: s.optional(s.string()),
      incidentTemplateImpact: s.optional(s.int()),
      incidentTemplateSummary: s.optional(s.string()),
      incidentTemplateDedupeString: s.optional(s.string()),
      incidentTemplateNotificationTargets: s.optional(s.array(s.lazy(() => notificationTargetItemSchema))),
      chatChannel: s.optional(s.lazy(() => chatChannelSchema)),
      engagements: s.optional(s.array(s.string())),
      actions: s.optional(s.array(s.lazy(() => actionSchema))),
      incidentTemplateTags: s.optional(s.record(s.string(), s.string())),
      integrations: s.optional(s.array(s.lazy(() => integrationSchema))),
    },
    { additionalProperties: s.json() },
  );
