import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { chatChannelSchema, type ChatChannel } from "./chat-channel.js";
import { incidentTemplateSchema, type IncidentTemplate } from "./incident-template.js";
import { integrationSchema, type Integration } from "./integration.js";

export type GetResponsePlanOutput = {
  /** The ARN of the response plan. */
  arn: string;
  /** The short format name of the response plan. The name can't contain spaces. */
  name: string;
  /** The long format name of the response plan. Can contain spaces. */
  displayName?: string;
  incidentTemplate: IncidentTemplate;
  /** Exactly one member is set. */
  chatChannel?: ChatChannel;
  /**
   * The Amazon Resource Name (ARN) for the contacts and escalation plans that the response plan
   * engages during an incident.
   */
  engagements?: string[];
  /** The actions that this response plan takes at the beginning of the incident. */
  actions?: Action[];
  /** Information about third-party services integrated into the Incident Manager response plan. */
  integrations?: Integration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getResponsePlanOutputSchema: Schema<GetResponsePlanOutput> = s.object<GetResponsePlanOutput>(
  {
    arn: s.string(),
    name: s.string(),
    displayName: s.optional(s.string()),
    incidentTemplate: incidentTemplateSchema,
    chatChannel: s.optional(s.lazy(() => chatChannelSchema)),
    engagements: s.optional(s.array(s.string())),
    actions: s.optional(s.array(s.lazy(() => actionSchema))),
    integrations: s.optional(s.array(s.lazy(() => integrationSchema))),
  },
  { additionalProperties: s.json() },
);
