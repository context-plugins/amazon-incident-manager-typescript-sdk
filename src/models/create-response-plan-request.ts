import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { chatChannelSchema, type ChatChannel } from "./chat-channel.js";
import { incidentTemplateSchema, type IncidentTemplate } from "./incident-template.js";
import { integrationSchema, type Integration } from "./integration.js";

export type CreateResponsePlanRequest = {
  /** A token ensuring that the operation is called only once with the specified details. */
  clientToken?: string;
  /** The short format name of the response plan. Can't include spaces. */
  name: string;
  /** The long format of the response plan name. This field can contain spaces. */
  displayName?: string;
  incidentTemplate: IncidentTemplate;
  /** Exactly one member is set. */
  chatChannel?: ChatChannel;
  /**
   * The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan
   * engages during an incident.
   */
  engagements?: string[];
  /** The actions that the response plan starts at the beginning of an incident. */
  actions?: Action[];
  /** A list of tags that you are adding to the response plan. */
  tags?: Record<string, string>;
  /** Information about third-party services integrated into the response plan. */
  integrations?: Integration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createResponsePlanRequestSchema: Schema<CreateResponsePlanRequest> =
  s.object<CreateResponsePlanRequest>(
    {
      clientToken: s.optional(s.string()),
      name: s.string(),
      displayName: s.optional(s.string()),
      incidentTemplate: incidentTemplateSchema,
      chatChannel: s.optional(s.lazy(() => chatChannelSchema)),
      engagements: s.optional(s.array(s.string())),
      actions: s.optional(s.array(s.lazy(() => actionSchema))),
      tags: s.optional(s.record(s.string(), s.string())),
      integrations: s.optional(s.array(s.lazy(() => integrationSchema))),
    },
    { additionalProperties: s.json() },
  );
