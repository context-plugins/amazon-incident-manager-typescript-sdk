import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  getTimelineEventOutputSchema,
  type GetTimelineEventOutput,
} from "../models/get-timeline-event-output.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Gettimelineevent {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Timeline Event
   *
   * @remarks
   * Retrieves a timeline event based on its ID and incident record.
   *
   * @returns Success
   *
   * @throws {@link Gettimelineevent.GetTimelineEventError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTimelineEvent(
    request: Gettimelineevent.GetTimelineEventRequest,
    options?: RequestOptions,
  ): ApiPromise<GetTimelineEventOutput, Gettimelineevent.GetTimelineEventError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate:
          this.#servers.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi("/getTimelineEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "incidentRecordArn", value: request.incidentRecordArn, schema: s.string() },
          { name: "eventId", value: request.eventId, schema: s.string() },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getTimelineEventOutputSchema },
        errorFactory: Gettimelineevent.GetTimelineEventError,
      },
      options,
    );
  }
}

export namespace Gettimelineevent {
  export type GetTimelineEventRequest = {
    /** The Amazon Resource Name (ARN) of the incident that includes the timeline event. */
    incidentRecordArn: string;
    /**
     * The ID of the event. You can get an event's ID when you create it, or by using
     * ListTimelineEvents.
     */
    eventId: string;
  };

  export class GetTimelineEventError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTimelineEventError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
