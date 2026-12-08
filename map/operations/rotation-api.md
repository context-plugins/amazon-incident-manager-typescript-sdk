<!-- Generated file — do not edit; regenerated with the SDK. -->

# RotationApi — operations

Accessor: `client.rotationApi` · Source: `src/resources/rotation-api.ts` · 5 operations · Request and error types: namespace `RotationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRotation

- **Signature**: `createRotation(request: RotationApi.CreateRotationRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationApi.CreateRotationError>`
- **Wire**: `POST /#CreateRotation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationApi.CreateRotationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationApi.CreateRotationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSystemsManagerIncidentManagerRotationApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSystemsManagerIncidentManagerRotationApi` | `xAmzTargetAwsSystemsManagerIncidentManagerRotationApiSchema` | `src/models/xamz-target-aws-systems-manager-incident-manager-rotation-api.ts` |

### deleteRotation

- **Signature**: `deleteRotation(request: RotationApi.DeleteRotationRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationApi.DeleteRotationError>`
- **Wire**: `POST /#DeleteRotation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationApi.DeleteRotationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationApi.DeleteRotationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRotation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRotation` | `xAmzTargetDeleteRotationSchema` | `src/models/xamz-target-delete-rotation.ts` |

### getRotation

- **Signature**: `getRotation(request: RotationApi.GetRotationRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationApi.GetRotationError>`
- **Wire**: `POST /#GetRotation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationApi.GetRotationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationApi.GetRotationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRotation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRotation` | `xAmzTargetGetRotationSchema` | `src/models/xamz-target-get-rotation.ts` |

### listRotations

- **Signature**: `listRotations(request: RotationApi.ListRotationsRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationApi.ListRotationsError>`
- **Wire**: `POST /#ListRotations`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationApi.ListRotationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationApi.ListRotationsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRotations` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRotations` | `xAmzTargetListRotationsSchema` | `src/models/xamz-target-list-rotations.ts` |

### updateRotation

- **Signature**: `updateRotation(request: RotationApi.UpdateRotationRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationApi.UpdateRotationError>`
- **Wire**: `POST /#UpdateRotation`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationApi.UpdateRotationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationApi.UpdateRotationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRotation` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRotation` | `xAmzTargetUpdateRotationSchema` | `src/models/xamz-target-update-rotation.ts` |

