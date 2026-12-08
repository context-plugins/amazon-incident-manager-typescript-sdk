<!-- Generated file — do not edit; regenerated with the SDK. -->

# ListIncidentRecords — operations

Accessor: `client.listIncidentRecords` · Source: `src/resources/list-incident-records.ts` · 1 operation · Request and error types: namespace `ListIncidentRecords`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listIncidentRecords

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listIncidentRecords(request?: ListIncidentRecords.ListIncidentRecordsRequestParams, options?: RequestOptions): ApiPromise<ListIncidentRecordsOutput, ListIncidentRecords.ListIncidentRecordsError>`
- **Wire**: `POST /listIncidentRecords`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListIncidentRecordsOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `ListIncidentRecords.ListIncidentRecordsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ListIncidentRecords.ListIncidentRecordsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ListIncidentRecordsRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIncidentRecordsRequest` | `listIncidentRecordsRequestSchema` | `src/models/list-incident-records-request.ts` |
| `ListIncidentRecordsOutput` | `listIncidentRecordsOutputSchema` | `src/models/list-incident-records-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

