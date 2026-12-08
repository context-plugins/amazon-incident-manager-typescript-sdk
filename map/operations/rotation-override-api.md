<!-- Generated file — do not edit; regenerated with the SDK. -->

# RotationOverrideApi — operations

Accessor: `client.rotationOverrideApi` · Source: `src/resources/rotation-override-api.ts` · 4 operations · Request and error types: namespace `RotationOverrideApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createRotationOverride

- **Signature**: `createRotationOverride(request: RotationOverrideApi.CreateRotationOverrideRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationOverrideApi.CreateRotationOverrideError>`
- **Wire**: `POST /#CreateRotationOverride`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationOverrideApi.CreateRotationOverrideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationOverrideApi.CreateRotationOverrideRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi` | `xAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApiSchema` | `src/models/xamz-target-aws-systems-manager-incident-manager-rotation-override-api.ts` |

### deleteRotationOverride

- **Signature**: `deleteRotationOverride(request: RotationOverrideApi.DeleteRotationOverrideRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationOverrideApi.DeleteRotationOverrideError>`
- **Wire**: `POST /#DeleteRotationOverride`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationOverrideApi.DeleteRotationOverrideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationOverrideApi.DeleteRotationOverrideRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteRotationOverride` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteRotationOverride` | `xAmzTargetDeleteRotationOverrideSchema` | `src/models/xamz-target-delete-rotation-override.ts` |

### getRotationOverride

- **Signature**: `getRotationOverride(request: RotationOverrideApi.GetRotationOverrideRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationOverrideApi.GetRotationOverrideError>`
- **Wire**: `POST /#GetRotationOverride`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationOverrideApi.GetRotationOverrideError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationOverrideApi.GetRotationOverrideRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetRotationOverride` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetRotationOverride` | `xAmzTargetGetRotationOverrideSchema` | `src/models/xamz-target-get-rotation-override.ts` |

### listRotationOverrides

- **Signature**: `listRotationOverrides(request: RotationOverrideApi.ListRotationOverridesRequestParams, options?: RequestOptions): ApiPromise<undefined, RotationOverrideApi.ListRotationOverridesError>`
- **Wire**: `POST /#ListRotationOverrides`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `RotationOverrideApi.ListRotationOverridesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `RotationOverrideApi.ListRotationOverridesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRotationOverrides` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRotationOverrides` | `xAmzTargetListRotationOverridesSchema` | `src/models/xamz-target-list-rotation-overrides.ts` |

