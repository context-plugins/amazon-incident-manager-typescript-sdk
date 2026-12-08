import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { ContactApi } from "./resources/contact-api.js";
import { ContactChannelApi } from "./resources/contact-channel-api.js";
import { CreateReplicationSet } from "./resources/create-replication-set.js";
import { CreateResponsePlan } from "./resources/create-response-plan.js";
import { CreateTimelineEvent } from "./resources/create-timeline-event.js";
import { DeleteIncidentRecord } from "./resources/delete-incident-record.js";
import { DeleteResponsePlan } from "./resources/delete-response-plan.js";
import { DeleteTimelineEvent } from "./resources/delete-timeline-event.js";
import { Deletereplicationset } from "./resources/deletereplicationset.js";
import { Deleteresourcepolicy } from "./resources/deleteresourcepolicy.js";
import { EngagementApi } from "./resources/engagement-api.js";
import { Getincidentrecord } from "./resources/getincidentrecord.js";
import { Getreplicationset } from "./resources/getreplicationset.js";
import { Getresourcepolicies } from "./resources/getresourcepolicies.js";
import { Getresponseplan } from "./resources/getresponseplan.js";
import { Gettimelineevent } from "./resources/gettimelineevent.js";
import { ListIncidentRecords } from "./resources/list-incident-records.js";
import { ListRelatedItems } from "./resources/list-related-items.js";
import { ListReplicationSets } from "./resources/list-replication-sets.js";
import { ListResponsePlans } from "./resources/list-response-plans.js";
import { ListTimelineEvents } from "./resources/list-timeline-events.js";
import { Operations } from "./resources/operations.js";
import { PageApi } from "./resources/page-api.js";
import { Putresourcepolicy } from "./resources/putresourcepolicy.js";
import { RotationApi } from "./resources/rotation-api.js";
import { RotationOverrideApi } from "./resources/rotation-override-api.js";
import { StartIncident } from "./resources/start-incident.js";
import { Tags } from "./resources/tags.js";
import { UpdateDeletionProtection } from "./resources/update-deletion-protection.js";
import { UpdateIncidentRecord } from "./resources/update-incident-record.js";
import { UpdateRelatedItems } from "./resources/update-related-items.js";
import { UpdateReplicationSet } from "./resources/update-replication-set.js";
import { UpdateResponsePlan } from "./resources/update-response-plan.js";
import { UpdateTimelineEvent } from "./resources/update-timeline-event.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Systems Manager Incident Manager. 5
 * operation(s).
 */
export class AmazonIncidentManagerClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #contactApi?: ContactApi;
  #contactChannelApi?: ContactChannelApi;
  #createReplicationSet?: CreateReplicationSet;
  #createResponsePlan?: CreateResponsePlan;
  #createTimelineEvent?: CreateTimelineEvent;
  #deleteIncidentRecord?: DeleteIncidentRecord;
  #deleteResponsePlan?: DeleteResponsePlan;
  #deleteTimelineEvent?: DeleteTimelineEvent;
  #deletereplicationset?: Deletereplicationset;
  #deleteresourcepolicy?: Deleteresourcepolicy;
  #engagementApi?: EngagementApi;
  #getincidentrecord?: Getincidentrecord;
  #getreplicationset?: Getreplicationset;
  #getresourcepolicies?: Getresourcepolicies;
  #getresponseplan?: Getresponseplan;
  #gettimelineevent?: Gettimelineevent;
  #listIncidentRecords?: ListIncidentRecords;
  #listRelatedItems?: ListRelatedItems;
  #listReplicationSets?: ListReplicationSets;
  #listResponsePlans?: ListResponsePlans;
  #listTimelineEvents?: ListTimelineEvents;
  #operations?: Operations;
  #pageApi?: PageApi;
  #putresourcepolicy?: Putresourcepolicy;
  #rotationApi?: RotationApi;
  #rotationOverrideApi?: RotationOverrideApi;
  #startIncident?: StartIncident;
  #tags?: Tags;
  #updateDeletionProtection?: UpdateDeletionProtection;
  #updateIncidentRecord?: UpdateIncidentRecord;
  #updateRelatedItems?: UpdateRelatedItems;
  #updateReplicationSet?: UpdateReplicationSet;
  #updateResponsePlan?: UpdateResponsePlan;
  #updateTimelineEvent?: UpdateTimelineEvent;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_INCIDENT_MANAGER_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIncidentManagerClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get contactApi(): ContactApi {
    return (this.#contactApi ??= new ContactApi(this.#rawClient, this.#servers, this.#auth));
  }

  get contactChannelApi(): ContactChannelApi {
    return (this.#contactChannelApi ??= new ContactChannelApi(this.#rawClient, this.#servers, this.#auth));
  }

  get createReplicationSet(): CreateReplicationSet {
    return (this.#createReplicationSet ??= new CreateReplicationSet(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get createResponsePlan(): CreateResponsePlan {
    return (this.#createResponsePlan ??= new CreateResponsePlan(this.#rawClient, this.#servers, this.#auth));
  }

  get createTimelineEvent(): CreateTimelineEvent {
    return (this.#createTimelineEvent ??= new CreateTimelineEvent(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deleteIncidentRecord(): DeleteIncidentRecord {
    return (this.#deleteIncidentRecord ??= new DeleteIncidentRecord(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deleteResponsePlan(): DeleteResponsePlan {
    return (this.#deleteResponsePlan ??= new DeleteResponsePlan(this.#rawClient, this.#servers, this.#auth));
  }

  get deleteTimelineEvent(): DeleteTimelineEvent {
    return (this.#deleteTimelineEvent ??= new DeleteTimelineEvent(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deletereplicationset(): Deletereplicationset {
    return (this.#deletereplicationset ??= new Deletereplicationset(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get deleteresourcepolicy(): Deleteresourcepolicy {
    return (this.#deleteresourcepolicy ??= new Deleteresourcepolicy(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get engagementApi(): EngagementApi {
    return (this.#engagementApi ??= new EngagementApi(this.#rawClient, this.#servers, this.#auth));
  }

  get getincidentrecord(): Getincidentrecord {
    return (this.#getincidentrecord ??= new Getincidentrecord(this.#rawClient, this.#servers, this.#auth));
  }

  get getreplicationset(): Getreplicationset {
    return (this.#getreplicationset ??= new Getreplicationset(this.#rawClient, this.#servers, this.#auth));
  }

  get getresourcepolicies(): Getresourcepolicies {
    return (this.#getresourcepolicies ??= new Getresourcepolicies(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get getresponseplan(): Getresponseplan {
    return (this.#getresponseplan ??= new Getresponseplan(this.#rawClient, this.#servers, this.#auth));
  }

  get gettimelineevent(): Gettimelineevent {
    return (this.#gettimelineevent ??= new Gettimelineevent(this.#rawClient, this.#servers, this.#auth));
  }

  get listIncidentRecords(): ListIncidentRecords {
    return (this.#listIncidentRecords ??= new ListIncidentRecords(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listRelatedItems(): ListRelatedItems {
    return (this.#listRelatedItems ??= new ListRelatedItems(this.#rawClient, this.#servers, this.#auth));
  }

  get listReplicationSets(): ListReplicationSets {
    return (this.#listReplicationSets ??= new ListReplicationSets(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get listResponsePlans(): ListResponsePlans {
    return (this.#listResponsePlans ??= new ListResponsePlans(this.#rawClient, this.#servers, this.#auth));
  }

  get listTimelineEvents(): ListTimelineEvents {
    return (this.#listTimelineEvents ??= new ListTimelineEvents(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get pageApi(): PageApi {
    return (this.#pageApi ??= new PageApi(this.#rawClient, this.#servers, this.#auth));
  }

  get putresourcepolicy(): Putresourcepolicy {
    return (this.#putresourcepolicy ??= new Putresourcepolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get rotationApi(): RotationApi {
    return (this.#rotationApi ??= new RotationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get rotationOverrideApi(): RotationOverrideApi {
    return (this.#rotationOverrideApi ??= new RotationOverrideApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get startIncident(): StartIncident {
    return (this.#startIncident ??= new StartIncident(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get updateDeletionProtection(): UpdateDeletionProtection {
    return (this.#updateDeletionProtection ??= new UpdateDeletionProtection(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get updateIncidentRecord(): UpdateIncidentRecord {
    return (this.#updateIncidentRecord ??= new UpdateIncidentRecord(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get updateRelatedItems(): UpdateRelatedItems {
    return (this.#updateRelatedItems ??= new UpdateRelatedItems(this.#rawClient, this.#servers, this.#auth));
  }

  get updateReplicationSet(): UpdateReplicationSet {
    return (this.#updateReplicationSet ??= new UpdateReplicationSet(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get updateResponsePlan(): UpdateResponsePlan {
    return (this.#updateResponsePlan ??= new UpdateResponsePlan(this.#rawClient, this.#servers, this.#auth));
  }

  get updateTimelineEvent(): UpdateTimelineEvent {
    return (this.#updateTimelineEvent ??= new UpdateTimelineEvent(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
