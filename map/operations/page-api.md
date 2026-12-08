<!-- Generated file — do not edit; regenerated with the SDK. -->

# PageApi — operations

Accessor: `client.pageApi` · Source: `src/resources/page-api.ts` · 4 operations · Request and error types: namespace `PageApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptPage

- **Signature**: `acceptPage(request: PageApi.AcceptPageRequestParams, options?: RequestOptions): ApiPromise<undefined, PageApi.AcceptPageError>`
- **Wire**: `POST /#AcceptPage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `PageApi.AcceptPageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PageApi.AcceptPageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSystemsManagerIncidentManagerPageApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSystemsManagerIncidentManagerPageApi` | `xAmzTargetAwsSystemsManagerIncidentManagerPageApiSchema` | `src/models/xamz-target-aws-systems-manager-incident-manager-page-api.ts` |

### describePage

- **Signature**: `describePage(request: PageApi.DescribePageRequestParams, options?: RequestOptions): ApiPromise<undefined, PageApi.DescribePageError>`
- **Wire**: `POST /#DescribePage`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `PageApi.DescribePageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PageApi.DescribePageRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribePage` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribePage` | `xAmzTargetDescribePageSchema` | `src/models/xamz-target-describe-page.ts` |

### listPagesByContact

- **Signature**: `listPagesByContact(request: PageApi.ListPagesByContactRequestParams, options?: RequestOptions): ApiPromise<undefined, PageApi.ListPagesByContactError>`
- **Wire**: `POST /#ListPagesByContact`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `PageApi.ListPagesByContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PageApi.ListPagesByContactRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPagesByContact` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPagesByContact` | `xAmzTargetListPagesByContactSchema` | `src/models/xamz-target-list-pages-by-contact.ts` |

### listPagesByEngagement

- **Signature**: `listPagesByEngagement(request: PageApi.ListPagesByEngagementRequestParams, options?: RequestOptions): ApiPromise<undefined, PageApi.ListPagesByEngagementError>`
- **Wire**: `POST /#ListPagesByEngagement`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `PageApi.ListPagesByEngagementError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `PageApi.ListPagesByEngagementRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListPagesByEngagement` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListPagesByEngagement` | `xAmzTargetListPagesByEngagementSchema` | `src/models/xamz-target-list-pages-by-engagement.ts` |

