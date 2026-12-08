import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsSystemsManagerIncidentManagerContactChannelApiSchema,
  type XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi,
} from "../models/xamz-target-aws-systems-manager-incident-manager-contact-channel-api.js";
import {
  xAmzTargetDeleteContactChannelSchema,
  type XAmzTargetDeleteContactChannel,
} from "../models/xamz-target-delete-contact-channel.js";
import {
  xAmzTargetGetContactChannelSchema,
  type XAmzTargetGetContactChannel,
} from "../models/xamz-target-get-contact-channel.js";
import {
  xAmzTargetListContactChannelsSchema,
  type XAmzTargetListContactChannels,
} from "../models/xamz-target-list-contact-channels.js";
import {
  xAmzTargetUpdateContactChannelSchema,
  type XAmzTargetUpdateContactChannel,
} from "../models/xamz-target-update-contact-channel.js";
import type { Servers } from "../servers.js";

export class ContactChannelApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Contact Channel
   *
   * @remarks
   * A contact channel is the method that Incident Manager uses to engage your contact.
   *
   * @returns Success
   *
   * @throws {@link ContactChannelApi.CreateContactChannelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createContactChannel(
    request: ContactChannelApi.CreateContactChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactChannelApi.CreateContactChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateContactChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSystemsManagerIncidentManagerContactChannelApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactChannelApi.CreateContactChannelError,
      },
      options,
    );
  }

  /**
   * Delete Contact Channel
   *
   * @remarks
   * To stop receiving engagements on a contact channel, you can delete the channel from a contact.
   * Deleting the contact channel does not remove it from the contact's engagement plan, but the
   * stage that includes the channel will be ignored. If you delete the only contact channel for a
   * contact, you'll no longer be able to engage that contact during an incident.
   *
   * @returns Success
   *
   * @throws {@link ContactChannelApi.DeleteContactChannelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteContactChannel(
    request: ContactChannelApi.DeleteContactChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactChannelApi.DeleteContactChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteContactChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteContactChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactChannelApi.DeleteContactChannelError,
      },
      options,
    );
  }

  /**
   * Get Contact Channel
   *
   * @remarks
   * List details about a specific contact channel.
   *
   * @returns Success
   *
   * @throws {@link ContactChannelApi.GetContactChannelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContactChannel(
    request: ContactChannelApi.GetContactChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactChannelApi.GetContactChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContactChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetContactChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactChannelApi.GetContactChannelError,
      },
      options,
    );
  }

  /**
   * List Contact Channels
   *
   * @remarks
   * Lists all contact channels for the specified contact.
   *
   * @returns Success
   *
   * @throws {@link ContactChannelApi.ListContactChannelsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listContactChannels(
    request: ContactChannelApi.ListContactChannelsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactChannelApi.ListContactChannelsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListContactChannels"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListContactChannelsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactChannelApi.ListContactChannelsError,
      },
      options,
    );
  }

  /**
   * Update Contact Channel
   *
   * @remarks
   * Updates a contact's contact channel.
   *
   * @returns Success
   *
   * @throws {@link ContactChannelApi.UpdateContactChannelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateContactChannel(
    request: ContactChannelApi.UpdateContactChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, ContactChannelApi.UpdateContactChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateContactChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateContactChannelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ContactChannelApi.UpdateContactChannelError,
      },
      options,
    );
  }
}

export namespace ContactChannelApi {
  export type CreateContactChannelRequestParams = {
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi;
  };

  export class CreateContactChannelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateContactChannelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteContactChannelRequestParams = {
    xAmzTarget: XAmzTargetDeleteContactChannel;
  };

  export class DeleteContactChannelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteContactChannelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetContactChannelRequestParams = {
    xAmzTarget: XAmzTargetGetContactChannel;
  };

  export class GetContactChannelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactChannelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type ListContactChannelsRequestParams = {
    xAmzTarget: XAmzTargetListContactChannels;
  };

  export class ListContactChannelsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListContactChannelsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type UpdateContactChannelRequestParams = {
    xAmzTarget: XAmzTargetUpdateContactChannel;
  };

  export class UpdateContactChannelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateContactChannelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
