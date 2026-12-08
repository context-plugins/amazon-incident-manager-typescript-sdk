import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import {
  batchGetIncidentFindingsOutputSchema,
  type BatchGetIncidentFindingsOutput,
} from "../models/batch-get-incident-findings-output.js";
import {
  batchGetIncidentFindingsRequestSchema,
  type BatchGetIncidentFindingsRequest,
} from "../models/batch-get-incident-findings-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listIncidentFindingsOutputSchema,
  type ListIncidentFindingsOutput,
} from "../models/list-incident-findings-output.js";
import {
  listIncidentFindingsRequestSchema,
  type ListIncidentFindingsRequest,
} from "../models/list-incident-findings-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetAwsSystemsManagerIncidentManagerOperationsApiSchema,
  type XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi,
} from "../models/xamz-target-aws-systems-manager-incident-manager-operations-api.js";
import {
  xAmzTargetDeactivateContactChannelSchema,
  type XAmzTargetDeactivateContactChannel,
} from "../models/xamz-target-deactivate-contact-channel.js";
import {
  xAmzTargetGetContactPolicySchema,
  type XAmzTargetGetContactPolicy,
} from "../models/xamz-target-get-contact-policy.js";
import {
  xAmzTargetListPageReceiptsSchema,
  type XAmzTargetListPageReceipts,
} from "../models/xamz-target-list-page-receipts.js";
import {
  xAmzTargetListPageResolutionsSchema,
  type XAmzTargetListPageResolutions,
} from "../models/xamz-target-list-page-resolutions.js";
import {
  xAmzTargetListPreviewRotationShiftsSchema,
  type XAmzTargetListPreviewRotationShifts,
} from "../models/xamz-target-list-preview-rotation-shifts.js";
import {
  xAmzTargetListRotationShiftsSchema,
  type XAmzTargetListRotationShifts,
} from "../models/xamz-target-list-rotation-shifts.js";
import {
  xAmzTargetPutContactPolicySchema,
  type XAmzTargetPutContactPolicy,
} from "../models/xamz-target-put-contact-policy.js";
import {
  xAmzTargetSendActivationCodeSchema,
  type XAmzTargetSendActivationCode,
} from "../models/xamz-target-send-activation-code.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Activate Contact Channel
   *
   * @remarks
   * Activates a contact's contact channel. Incident Manager can't engage a contact until the
   * contact channel has been activated.
   *
   * @returns Success
   *
   * @throws {@link Operations.ActivateContactChannelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  activateContactChannel(
    request: Operations.ActivateContactChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ActivateContactChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ActivateContactChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsSystemsManagerIncidentManagerOperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ActivateContactChannelError,
      },
      options,
    );
  }

  /**
   * Batch Get Incident Findings
   *
   * @remarks
   * Retrieves details about all specified findings for an incident, including descriptive details
   * about each finding. A finding represents a recent application environment change made by an
   * CodeDeploy deployment or an CloudFormation stack creation or update that can be investigated as
   * a potential cause of the incident.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchGetIncidentFindingsApiError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetIncidentFindings(
    request: Operations.BatchGetIncidentFindingsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetIncidentFindingsOutput, Operations.BatchGetIncidentFindingsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi(
            "/batchGetIncidentFindings",
          ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => batchGetIncidentFindingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetIncidentFindingsOutputSchema },
        errorFactory: Operations.BatchGetIncidentFindingsApiError,
      },
      options,
    );
  }

  /**
   * Deactivate Contact Channel
   *
   * @remarks
   * To no longer receive Incident Manager engagements to a contact channel, you can deactivate the
   * channel.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeactivateContactChannelError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deactivateContactChannel(
    request: Operations.DeactivateContactChannelRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeactivateContactChannelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeactivateContactChannel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeactivateContactChannelSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeactivateContactChannelError,
      },
      options,
    );
  }

  /**
   * Get Contact Policy
   *
   * @remarks
   * Retrieves the resource policies attached to the specified contact or escalation plan.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetContactPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getContactPolicy(
    request: Operations.GetContactPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetContactPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetContactPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetContactPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetContactPolicyError,
      },
      options,
    );
  }

  /**
   * List Incident Findings
   *
   * @remarks
   * Retrieves a list of the IDs of findings, plus their last modified times, that have been
   * identified for a specified incident. A finding represents a recent application environment
   * change made by an CloudFormation stack creation or update or an CodeDeploy deployment that can
   * be investigated as a potential cause of the incident.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListIncidentFindingsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIncidentFindings(
    request: Operations.ListIncidentFindingsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListIncidentFindingsOutput, Operations.ListIncidentFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate:
          this.#servers.defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi(
            "/listIncidentFindings",
          ),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => listIncidentFindingsRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listIncidentFindingsOutputSchema },
        errorFactory: Operations.ListIncidentFindingsError,
      },
      options,
    );
  }

  /**
   * List Page Receipts
   *
   * @remarks
   * Lists all of the engagements to contact channels that have been acknowledged.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPageReceiptsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPageReceipts(
    request: Operations.ListPageReceiptsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPageReceiptsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPageReceipts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPageReceiptsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPageReceiptsError,
      },
      options,
    );
  }

  /**
   * List Page Resolutions
   *
   * @remarks
   * Returns the resolution path of an engagement. For example, the escalation plan engaged in an
   * incident might target an on-call schedule that includes several contacts in a rotation, but
   * just one contact on-call when the incident starts. The resolution path indicates the hierarchy
   * of escalation plan > on-call schedule > contact.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPageResolutionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPageResolutions(
    request: Operations.ListPageResolutionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPageResolutionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPageResolutions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListPageResolutionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPageResolutionsError,
      },
      options,
    );
  }

  /**
   * List Preview Rotation Shifts
   *
   * @remarks
   * Returns a list of shifts based on rotation configuration parameters. The Incident Manager
   * primarily uses this operation to populate the Preview calendar. It is not typically run by end
   * users.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListPreviewRotationShiftsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPreviewRotationShifts(
    request: Operations.ListPreviewRotationShiftsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListPreviewRotationShiftsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListPreviewRotationShifts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListPreviewRotationShiftsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListPreviewRotationShiftsError,
      },
      options,
    );
  }

  /**
   * List Rotation Shifts
   *
   * @remarks
   * Returns a list of shifts generated by an existing rotation in the system.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRotationShiftsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRotationShifts(
    request: Operations.ListRotationShiftsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRotationShiftsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListRotationShifts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRotationShiftsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRotationShiftsError,
      },
      options,
    );
  }

  /**
   * Put Contact Policy
   *
   * @remarks
   * Adds a resource policy to the specified contact or escalation plan. The resource policy is used
   * to share the contact or escalation plan using Resource Access Manager (RAM). For more
   * information about cross-account sharing, see Setting up cross-account functionality.
   *
   * @returns Success
   *
   * @throws {@link Operations.PutContactPolicyError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  putContactPolicy(
    request: Operations.PutContactPolicyRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PutContactPolicyError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#PutContactPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetPutContactPolicySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PutContactPolicyError,
      },
      options,
    );
  }

  /**
   * Send Activation Code
   *
   * @remarks
   * Sends an activation code to a contact channel. The contact can use this code to activate the
   * contact channel in the console or with the ActivateChannel operation. Incident Manager can't
   * engage a contact channel until it has been activated.
   *
   * @returns Success
   *
   * @throws {@link Operations.SendActivationCodeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonIncidentManagerError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendActivationCode(
    request: Operations.SendActivationCodeRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SendActivationCodeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#SendActivationCode"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSendActivationCodeSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SendActivationCodeError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ActivateContactChannelRequestParams = {
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi;
  };

  export class ActivateContactChannelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActivateContactChannelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchGetIncidentFindingsRequestParams = {
    body?: BatchGetIncidentFindingsRequest;
  };

  export class BatchGetIncidentFindingsApiError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetIncidentFindingsApiError> = [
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

  export type DeactivateContactChannelRequestParams = {
    xAmzTarget: XAmzTargetDeactivateContactChannel;
  };

  export class DeactivateContactChannelError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeactivateContactChannelError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetContactPolicyRequestParams = {
    xAmzTarget: XAmzTargetGetContactPolicy;
  };

  export class GetContactPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetContactPolicyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListIncidentFindingsRequestParams = {
    body?: ListIncidentFindingsRequest;
  };

  export class ListIncidentFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListIncidentFindingsError> = [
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

  export type ListPageReceiptsRequestParams = {
    xAmzTarget: XAmzTargetListPageReceipts;
  };

  export class ListPageReceiptsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPageReceiptsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPageResolutionsRequestParams = {
    xAmzTarget: XAmzTargetListPageResolutions;
  };

  export class ListPageResolutionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPageResolutionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListPreviewRotationShiftsRequestParams = {
    xAmzTarget: XAmzTargetListPreviewRotationShifts;
  };

  export class ListPreviewRotationShiftsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListPreviewRotationShiftsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRotationShiftsRequestParams = {
    xAmzTarget: XAmzTargetListRotationShifts;
  };

  export class ListRotationShiftsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRotationShiftsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PutContactPolicyRequestParams = {
    xAmzTarget: XAmzTargetPutContactPolicy;
  };

  export class PutContactPolicyError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error409", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error429", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PutContactPolicyError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SendActivationCodeRequestParams = {
    xAmzTarget: XAmzTargetSendActivationCode;
  };

  export class SendActivationCodeError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error404", undefined>
      | Declared<"error402", undefined>
      | Declared<"error429", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendActivationCodeError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 402, kind: "error402", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }
}
