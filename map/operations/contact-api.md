<!-- Generated file — do not edit; regenerated with the SDK. -->

# ContactApi — operations

Accessor: `client.contactApi` · Source: `src/resources/contact-api.ts` · 5 operations · Request and error types: namespace `ContactApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createContact

- **Signature**: `createContact(request: ContactApi.CreateContactRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactApi.CreateContactError>`
- **Wire**: `POST /#CreateContact`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactApi.CreateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactApi.CreateContactRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### deleteContact

- **Signature**: `deleteContact(request: ContactApi.DeleteContactRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactApi.DeleteContactError>`
- **Wire**: `POST /#DeleteContact`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactApi.DeleteContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error409"` [409] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactApi.DeleteContactRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteContact` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteContact` | `xAmzTargetDeleteContactSchema` | `src/models/xamz-target-delete-contact.ts` |

### getContact

- **Signature**: `getContact(request: ContactApi.GetContactRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactApi.GetContactError>`
- **Wire**: `POST /#GetContact`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactApi.GetContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactApi.GetContactRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetContact` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetContact` | `xAmzTargetGetContactSchema` | `src/models/xamz-target-get-contact.ts` |

### listContacts

- **Signature**: `listContacts(request: ContactApi.ListContactsRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactApi.ListContactsError>`
- **Wire**: `POST /#ListContacts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactApi.ListContactsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error429"` [429] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactApi.ListContactsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListContacts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListContacts` | `xAmzTargetListContactsSchema` | `src/models/xamz-target-list-contacts.ts` |

### updateContact

- **Signature**: `updateContact(request: ContactApi.UpdateContactRequestParams, options?: RequestOptions): ApiPromise<undefined, ContactApi.UpdateContactError>`
- **Wire**: `POST /#UpdateContact`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ContactApi.UpdateContactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error404"` [404] no body · `"error402"` [402] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ContactApi.UpdateContactRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateContact` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateContact` | `xAmzTargetUpdateContactSchema` | `src/models/xamz-target-update-contact.ts` |

