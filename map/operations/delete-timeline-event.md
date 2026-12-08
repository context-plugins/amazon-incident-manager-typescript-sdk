<!-- Generated file — do not edit; regenerated with the SDK. -->

# DeleteTimelineEvent — operations

Accessor: `client.deleteTimelineEvent` · Source: `src/resources/delete-timeline-event.ts` · 1 operation · Request and error types: namespace `DeleteTimelineEvent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteTimelineEvent

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteTimelineEvent(request?: DeleteTimelineEvent.DeleteTimelineEventRequestParams, options?: RequestOptions): ApiPromise<Record<string, unknown>, DeleteTimelineEvent.DeleteTimelineEventError>`
- **Wire**: `POST /deleteTimelineEvent`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `DeleteTimelineEvent.DeleteTimelineEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DeleteTimelineEvent.DeleteTimelineEventRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteTimelineEventRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteTimelineEventRequest` | `deleteTimelineEventRequestSchema` | `src/models/delete-timeline-event-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

