<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 11 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activateContactChannel

- **Signature**: `activateContactChannel(request: Operations.ActivateContactChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ActivateContactChannelError>`
- **Wire**: `POST /#ActivateContactChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.ActivateContactChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ActivateContactChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi` | `xAmzTargetAwsSystemsManagerIncidentManagerOperationsApiSchema` | `src/models/xamz-target-aws-systems-manager-incident-manager-operations-api.ts` |

### batchGetIncidentFindings

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `batchGetIncidentFindings(request?: Operations.BatchGetIncidentFindingsRequestParams, options?: RequestOptions): ApiPromise<BatchGetIncidentFindingsOutput, Operations.BatchGetIncidentFindingsApiError>`
- **Wire**: `POST /batchGetIncidentFindings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetIncidentFindingsOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.BatchGetIncidentFindingsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchGetIncidentFindingsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `BatchGetIncidentFindingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `BatchGetIncidentFindingsRequest` | `batchGetIncidentFindingsRequestSchema` | `src/models/batch-get-incident-findings-request.ts` |
| `BatchGetIncidentFindingsOutput` | `batchGetIncidentFindingsOutputSchema` | `src/models/batch-get-incident-findings-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deactivateContactChannel

- **Signature**: `deactivateContactChannel(request: Operations.DeactivateContactChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DeactivateContactChannelError>`
- **Wire**: `POST /#DeactivateContactChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.DeactivateContactChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeactivateContactChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeactivateContactChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeactivateContactChannel` | `xAmzTargetDeactivateContactChannelSchema` | `src/models/xamz-target-deactivate-contact-channel.ts` |

### getContactPolicy

- **Signature**: `getContactPolicy(request: Operations.GetContactPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetContactPolicyError>`
- **Wire**: `POST /#GetContactPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.GetContactPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetContactPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContactPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContactPolicy` | `xAmzTargetGetContactPolicySchema` | `src/models/xamz-target-get-contact-policy.ts` |

### listIncidentFindings

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIncidentFindings(request?: Operations.ListIncidentFindingsRequestParams, options?: RequestOptions): ApiPromise<ListIncidentFindingsOutput, Operations.ListIncidentFindingsError>`
- **Wire**: `POST /listIncidentFindings`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListIncidentFindingsOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.ListIncidentFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListIncidentFindingsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListIncidentFindingsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIncidentFindingsRequest` | `listIncidentFindingsRequestSchema` | `src/models/list-incident-findings-request.ts` |
| `ListIncidentFindingsOutput` | `listIncidentFindingsOutputSchema` | `src/models/list-incident-findings-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listPageReceipts

- **Signature**: `listPageReceipts(request: Operations.ListPageReceiptsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPageReceiptsError>`
- **Wire**: `POST /#ListPageReceipts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.ListPageReceiptsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPageReceiptsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPageReceipts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPageReceipts` | `xAmzTargetListPageReceiptsSchema` | `src/models/xamz-target-list-page-receipts.ts` |

### listPageResolutions

- **Signature**: `listPageResolutions(request: Operations.ListPageResolutionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPageResolutionsError>`
- **Wire**: `POST /#ListPageResolutions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.ListPageResolutionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPageResolutionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPageResolutions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPageResolutions` | `xAmzTargetListPageResolutionsSchema` | `src/models/xamz-target-list-page-resolutions.ts` |

### listPreviewRotationShifts

- **Signature**: `listPreviewRotationShifts(request: Operations.ListPreviewRotationShiftsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListPreviewRotationShiftsError>`
- **Wire**: `POST /#ListPreviewRotationShifts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.ListPreviewRotationShiftsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListPreviewRotationShiftsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPreviewRotationShifts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPreviewRotationShifts` | `xAmzTargetListPreviewRotationShiftsSchema` | `src/models/xamz-target-list-preview-rotation-shifts.ts` |

### listRotationShifts

- **Signature**: `listRotationShifts(request: Operations.ListRotationShiftsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRotationShiftsError>`
- **Wire**: `POST /#ListRotationShifts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.ListRotationShiftsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRotationShiftsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRotationShifts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRotationShifts` | `xAmzTargetListRotationShiftsSchema` | `src/models/xamz-target-list-rotation-shifts.ts` |

### putContactPolicy

- **Signature**: `putContactPolicy(request: Operations.PutContactPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PutContactPolicyError>`
- **Wire**: `POST /#PutContactPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.PutContactPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PutContactPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetPutContactPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetPutContactPolicy` | `xAmzTargetPutContactPolicySchema` | `src/models/xamz-target-put-contact-policy.ts` |

### sendActivationCode

- **Signature**: `sendActivationCode(request: Operations.SendActivationCodeRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SendActivationCodeError>`
- **Wire**: `POST /#SendActivationCode`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `Operations.SendActivationCodeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SendActivationCodeRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSendActivationCode` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSendActivationCode` | `xAmzTargetSendActivationCodeSchema` | `src/models/xamz-target-send-activation-code.ts` |

