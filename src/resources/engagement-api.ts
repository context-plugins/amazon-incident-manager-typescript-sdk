import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSystemsManagerIncidentManagerEngagementApiSchema,
  type XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi,
} from "../models/xamz-target-aws-systems-manager-incident-manager-engagement-api.js";
import {
  xAmzTargetListEngagementsSchema,
  type XAmzTargetListEngagements,
} from "../models/xamz-target-list-engagements.js";
import {
  xAmzTargetStartEngagementSchema,
  type XAmzTargetStartEngagement,
} from "../models/xamz-target-start-engagement.js";
import {
  xAmzTargetStopEngagementSchema,
  type XAmzTargetStopEngagement,
} from "../models/xamz-target-stop-engagement.js";
import type { Servers } from "../servers.js";

export class EngagementApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Engagement
   *
   * @remarks
   * Incident Manager uses engagements to engage contacts and escalation plans during an incident.
   * Use this command to describe the engagement that occurred during an incident.
   *
   * @returns Success
   *
   * @throws {@link EngagementApi.DescribeEngagementError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEngagement(
    request: EngagementApi.DescribeEngagementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EngagementApi.DescribeEngagementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEngagement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSystemsManagerIncidentManagerEngagementApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EngagementApi.DescribeEngagementError,
      },
      options,
    );
  }

  /**
   * List Engagements
   *
   * @remarks
   * Lists all engagements that have happened in an incident.
   *
   * @returns Success
   *
   * @throws {@link EngagementApi.ListEngagementsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEngagements(
    request: EngagementApi.ListEngagementsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EngagementApi.ListEngagementsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListEngagements"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEngagementsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EngagementApi.ListEngagementsError,
      },
      options,
    );
  }

  /**
   * Start Engagement
   *
   * @remarks
   * Starts an engagement to a contact or escalation plan. The engagement engages each contact
   * specified in the incident.
   *
   * @returns Success
   *
   * @throws {@link EngagementApi.StartEngagementError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startEngagement(
    request: EngagementApi.StartEngagementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EngagementApi.StartEngagementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartEngagement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartEngagementSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EngagementApi.StartEngagementError,
      },
      options,
    );
  }

  /**
   * Stop Engagement
   *
   * @remarks
   * Stops an engagement before it finishes the final stage of the escalation plan or engagement
   * plan. Further contacts aren't engaged.
   *
   * @returns Success
   *
   * @throws {@link EngagementApi.StopEngagementError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopEngagement(
    request: EngagementApi.StopEngagementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, EngagementApi.StopEngagementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopEngagement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopEngagementSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: EngagementApi.StopEngagementError,
      },
      options,
    );
  }
}

export namespace EngagementApi {
  export type DescribeEngagementRequestParams = {
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi;
  };

  export class DescribeEngagementError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEngagementError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListEngagementsRequestParams = {
    xAmzTarget: XAmzTargetListEngagements;
  };

  export class ListEngagementsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEngagementsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartEngagementRequestParams = {
    xAmzTarget: XAmzTargetStartEngagement;
  };

  export class StartEngagementError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartEngagementError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type StopEngagementRequestParams = {
    xAmzTarget: XAmzTargetStopEngagement;
  };

  export class StopEngagementError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopEngagementError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
