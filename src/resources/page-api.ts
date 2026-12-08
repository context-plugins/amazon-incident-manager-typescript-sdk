import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSystemsManagerIncidentManagerPageApiSchema,
  type XAmzTargetAwsSystemsManagerIncidentManagerPageApi,
} from "../models/xamz-target-aws-systems-manager-incident-manager-page-api.js";
import {
  xAmzTargetDescribePageSchema,
  type XAmzTargetDescribePage,
} from "../models/xamz-target-describe-page.js";
import {
  xAmzTargetListPagesByContactSchema,
  type XAmzTargetListPagesByContact,
} from "../models/xamz-target-list-pages-by-contact.js";
import {
  xAmzTargetListPagesByEngagementSchema,
  type XAmzTargetListPagesByEngagement,
} from "../models/xamz-target-list-pages-by-engagement.js";
import type { Servers } from "../servers.js";

export class PageApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Page
   *
   * @remarks
   * Used to acknowledge an engagement to a contact channel during an incident.
   *
   * @returns Success
   *
   * @throws {@link PageApi.AcceptPageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptPage(
    request: PageApi.AcceptPageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PageApi.AcceptPageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcceptPage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSystemsManagerIncidentManagerPageApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PageApi.AcceptPageError,
      },
      options,
    );
  }

  /**
   * Describe Page
   *
   * @remarks
   * Lists details of the engagement to a contact channel.
   *
   * @returns Success
   *
   * @throws {@link PageApi.DescribePageError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePage(
    request: PageApi.DescribePageRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PageApi.DescribePageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePage"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribePageSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PageApi.DescribePageError,
      },
      options,
    );
  }

  /**
   * List Pages By Contact
   *
   * @remarks
   * Lists the engagements to a contact's contact channels.
   *
   * @returns Success
   *
   * @throws {@link PageApi.ListPagesByContactError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPagesByContact(
    request: PageApi.ListPagesByContactRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PageApi.ListPagesByContactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPagesByContact"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPagesByContactSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PageApi.ListPagesByContactError,
      },
      options,
    );
  }

  /**
   * List Pages By Engagement
   *
   * @remarks
   * Lists the engagements to contact channels that occurred by engaging a contact.
   *
   * @returns Success
   *
   * @throws {@link PageApi.ListPagesByEngagementError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPagesByEngagement(
    request: PageApi.ListPagesByEngagementRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, PageApi.ListPagesByEngagementError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPagesByEngagement"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPagesByEngagementSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: PageApi.ListPagesByEngagementError,
      },
      options,
    );
  }
}

export namespace PageApi {
  export type AcceptPageRequestParams = {
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerPageApi;
  };

  export class AcceptPageError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AcceptPageError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribePageRequestParams = {
    xAmzTarget: XAmzTargetDescribePage;
  };

  export class DescribePageError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DescribePageError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListPagesByContactRequestParams = {
    xAmzTarget: XAmzTargetListPagesByContact;
  };

  export class ListPagesByContactError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPagesByContactError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPagesByEngagementRequestParams = {
    xAmzTarget: XAmzTargetListPagesByEngagement;
  };

  export class ListPagesByEngagementError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPagesByEngagementError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
