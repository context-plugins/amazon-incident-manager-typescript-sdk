import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApiSchema,
  type XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi,
} from "../models/xamz-target-aws-systems-manager-incident-manager-rotation-override-api.js";
import {
  xAmzTargetDeleteRotationOverrideSchema,
  type XAmzTargetDeleteRotationOverride,
} from "../models/xamz-target-delete-rotation-override.js";
import {
  xAmzTargetGetRotationOverrideSchema,
  type XAmzTargetGetRotationOverride,
} from "../models/xamz-target-get-rotation-override.js";
import {
  xAmzTargetListRotationOverridesSchema,
  type XAmzTargetListRotationOverrides,
} from "../models/xamz-target-list-rotation-overrides.js";
import type { Servers } from "../servers.js";

export class RotationOverrideApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Rotation Override
   *
   * @remarks
   * Creates an override for a rotation in an on-call schedule.
   *
   * @returns Success
   *
   * @throws {@link RotationOverrideApi.CreateRotationOverrideError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRotationOverride(
    request: RotationOverrideApi.CreateRotationOverrideRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationOverrideApi.CreateRotationOverrideError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRotationOverride"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationOverrideApi.CreateRotationOverrideError,
      },
      options,
    );
  }

  /**
   * Delete Rotation Override
   *
   * @remarks
   * Deletes an existing override for an on-call rotation.
   *
   * @returns Success
   *
   * @throws {@link RotationOverrideApi.DeleteRotationOverrideError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRotationOverride(
    request: RotationOverrideApi.DeleteRotationOverrideRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationOverrideApi.DeleteRotationOverrideError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRotationOverride"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRotationOverrideSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationOverrideApi.DeleteRotationOverrideError,
      },
      options,
    );
  }

  /**
   * Get Rotation Override
   *
   * @remarks
   * Retrieves information about an override to an on-call rotation.
   *
   * @returns Success
   *
   * @throws {@link RotationOverrideApi.GetRotationOverrideError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRotationOverride(
    request: RotationOverrideApi.GetRotationOverrideRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationOverrideApi.GetRotationOverrideError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRotationOverride"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRotationOverrideSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationOverrideApi.GetRotationOverrideError,
      },
      options,
    );
  }

  /**
   * List Rotation Overrides
   *
   * @remarks
   * Retrieves a list of overrides currently specified for an on-call rotation.
   *
   * @returns Success
   *
   * @throws {@link RotationOverrideApi.ListRotationOverridesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRotationOverrides(
    request: RotationOverrideApi.ListRotationOverridesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationOverrideApi.ListRotationOverridesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRotationOverrides"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRotationOverridesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationOverrideApi.ListRotationOverridesError,
      },
      options,
    );
  }
}

export namespace RotationOverrideApi {
  export type CreateRotationOverrideRequestParams = {
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi;
  };

  export class CreateRotationOverrideError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRotationOverrideError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRotationOverrideRequestParams = {
    xAmzTarget: XAmzTargetDeleteRotationOverride;
  };

  export class DeleteRotationOverrideError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRotationOverrideError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRotationOverrideRequestParams = {
    xAmzTarget: XAmzTargetGetRotationOverride;
  };

  export class GetRotationOverrideError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRotationOverrideError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRotationOverridesRequestParams = {
    xAmzTarget: XAmzTargetListRotationOverrides;
  };

  export class ListRotationOverridesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRotationOverridesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
