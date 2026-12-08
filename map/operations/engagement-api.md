<!-- Generated file — do not edit; regenerated with the SDK. -->

# EngagementApi — operations

Accessor: `client.engagementApi` · Source: `src/resources/engagement-api.ts` · 4 operations · Request and error types: namespace `EngagementApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeEngagement

- **Signature**: `describeEngagement(request: EngagementApi.DescribeEngagementRequestParams, options?: RequestOptions): ApiPromise<undefined, EngagementApi.DescribeEngagementError>`
- **Wire**: `POST /#DescribeEngagement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `EngagementApi.DescribeEngagementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EngagementApi.DescribeEngagementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi` | `xAmzTargetAwsSystemsManagerIncidentManagerEngagementApiSchema` | `src/models/xamz-target-aws-systems-manager-incident-manager-engagement-api.ts` |

### listEngagements

- **Signature**: `listEngagements(request: EngagementApi.ListEngagementsRequestParams, options?: RequestOptions): ApiPromise<undefined, EngagementApi.ListEngagementsError>`
- **Wire**: `POST /#ListEngagements`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `EngagementApi.ListEngagementsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EngagementApi.ListEngagementsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEngagements` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEngagements` | `xAmzTargetListEngagementsSchema` | `src/models/xamz-target-list-engagements.ts` |

### startEngagement

- **Signature**: `startEngagement(request: EngagementApi.StartEngagementRequestParams, options?: RequestOptions): ApiPromise<undefined, EngagementApi.StartEngagementError>`
- **Wire**: `POST /#StartEngagement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `EngagementApi.StartEngagementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EngagementApi.StartEngagementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartEngagement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartEngagement` | `xAmzTargetStartEngagementSchema` | `src/models/xamz-target-start-engagement.ts` |

### stopEngagement

- **Signature**: `stopEngagement(request: EngagementApi.StopEngagementRequestParams, options?: RequestOptions): ApiPromise<undefined, EngagementApi.StopEngagementError>`
- **Wire**: `POST /#StopEngagement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `EngagementApi.StopEngagementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `EngagementApi.StopEngagementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopEngagement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopEngagement` | `xAmzTargetStopEngagementSchema` | `src/models/xamz-target-stop-engagement.ts` |

