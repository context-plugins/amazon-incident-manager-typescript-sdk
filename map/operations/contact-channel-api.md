<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContactChannelApi — operations

Accessor: `client.contactChannelApi` · Source: `src/resources/contact-channel-api.ts` · 5 operations · Request and error types: namespace `ContactChannelApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContactChannel

- **Signature**: `createContactChannel(request: ContactChannelApi.CreateContactChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactChannelApi.CreateContactChannelError>`
- **Wire**: `POST /#CreateContactChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactChannelApi.CreateContactChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactChannelApi.CreateContactChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi` | `xAmzTargetAwsSystemsManagerIncidentManagerContactChannelApiSchema` | `src/models/xamz-target-aws-systems-manager-incident-manager-contact-channel-api.ts` |

### deleteContactChannel

- **Signature**: `deleteContactChannel(request: ContactChannelApi.DeleteContactChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactChannelApi.DeleteContactChannelError>`
- **Wire**: `POST /#DeleteContactChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactChannelApi.DeleteContactChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactChannelApi.DeleteContactChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContactChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContactChannel` | `xAmzTargetDeleteContactChannelSchema` | `src/models/xamz-target-delete-contact-channel.ts` |

### getContactChannel

- **Signature**: `getContactChannel(request: ContactChannelApi.GetContactChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactChannelApi.GetContactChannelError>`
- **Wire**: `POST /#GetContactChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactChannelApi.GetContactChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactChannelApi.GetContactChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContactChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContactChannel` | `xAmzTargetGetContactChannelSchema` | `src/models/xamz-target-get-contact-channel.ts` |

### listContactChannels

- **Signature**: `listContactChannels(request: ContactChannelApi.ListContactChannelsRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactChannelApi.ListContactChannelsError>`
- **Wire**: `POST /#ListContactChannels`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactChannelApi.ListContactChannelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactChannelApi.ListContactChannelsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContactChannels` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContactChannels` | `xAmzTargetListContactChannelsSchema` | `src/models/xamz-target-list-contact-channels.ts` |

### updateContactChannel

- **Signature**: `updateContactChannel(request: ContactChannelApi.UpdateContactChannelRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactChannelApi.UpdateContactChannelError>`
- **Wire**: `POST /#UpdateContactChannel`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactChannelApi.UpdateContactChannelError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactChannelApi.UpdateContactChannelRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContactChannel` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContactChannel` | `xAmzTargetUpdateContactChannelSchema` | `src/models/xamz-target-update-contact-channel.ts` |

