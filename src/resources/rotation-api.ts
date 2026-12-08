import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSystemsManagerIncidentManagerRotationApiSchema,
  type XAmzTargetAwsSystemsManagerIncidentManagerRotationApi,
} from "../models/xamz-target-aws-systems-manager-incident-manager-rotation-api.js";
import {
  xAmzTargetDeleteRotationSchema,
  type XAmzTargetDeleteRotation,
} from "../models/xamz-target-delete-rotation.js";
import {
  xAmzTargetGetRotationSchema,
  type XAmzTargetGetRotation,
} from "../models/xamz-target-get-rotation.js";
import {
  xAmzTargetListRotationsSchema,
  type XAmzTargetListRotations,
} from "../models/xamz-target-list-rotations.js";
import {
  xAmzTargetUpdateRotationSchema,
  type XAmzTargetUpdateRotation,
} from "../models/xamz-target-update-rotation.js";
import type { Servers } from "../servers.js";

export class RotationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Rotation
   *
   * @remarks
   * Creates a rotation in an on-call schedule.
   *
   * @returns Success
   *
   * @throws {@link RotationApi.CreateRotationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createRotation(
    request: RotationApi.CreateRotationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationApi.CreateRotationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateRotation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSystemsManagerIncidentManagerRotationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationApi.CreateRotationError,
      },
      options,
    );
  }

  /**
   * Delete Rotation
   *
   * @remarks
   * Deletes a rotation from the system. If a rotation belongs to more than one on-call schedule,
   * this operation deletes it from all of them.
   *
   * @returns Success
   *
   * @throws {@link RotationApi.DeleteRotationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteRotation(
    request: RotationApi.DeleteRotationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationApi.DeleteRotationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteRotation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteRotationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationApi.DeleteRotationError,
      },
      options,
    );
  }

  /**
   * Get Rotation
   *
   * @remarks
   * Retrieves information about an on-call rotation.
   *
   * @returns Success
   *
   * @throws {@link RotationApi.GetRotationError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getRotation(
    request: RotationApi.GetRotationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationApi.GetRotationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetRotation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetRotationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationApi.GetRotationError,
      },
      options,
    );
  }

  /**
   * List Rotations
   *
   * @remarks
   * Retrieves a list of on-call rotations.
   *
   * @returns Success
   *
   * @throws {@link RotationApi.ListRotationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRotations(
    request: RotationApi.ListRotationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationApi.ListRotationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRotations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRotationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationApi.ListRotationsError,
      },
      options,
    );
  }

  /**
   * Update Rotation
   *
   * @remarks
   * Updates the information specified for an on-call rotation.
   *
   * @returns Success
   *
   * @throws {@link RotationApi.UpdateRotationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRotation(
    request: RotationApi.UpdateRotationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, RotationApi.UpdateRotationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRotation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateRotationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: RotationApi.UpdateRotationError,
      },
      options,
    );
  }
}

export namespace RotationApi {
  export type CreateRotationRequestParams = {
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerRotationApi;
  };

  export class CreateRotationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateRotationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteRotationRequestParams = {
    xAmzTarget: XAmzTargetDeleteRotation;
  };

  export class DeleteRotationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteRotationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetRotationRequestParams = {
    xAmzTarget: XAmzTargetGetRotation;
  };

  export class GetRotationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetRotationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRotationsRequestParams = {
    xAmzTarget: XAmzTargetListRotations;
  };

  export class ListRotationsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRotationsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRotationRequestParams = {
    xAmzTarget: XAmzTargetUpdateRotation;
  };

  export class UpdateRotationError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRotationError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
