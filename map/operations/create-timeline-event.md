<!-- Generated file — do not edit; regenerated with the SDK. -->

# CreateTimelineEvent — operations

Accessor: `client.createTimelineEvent` · Source: `src/resources/create-timeline-event.ts` · 1 operation · Request and error types: namespace `CreateTimelineEvent`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-incident-manager`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createTimelineEvent

- **Server**: `defaultAwsSystemsManagerIncidentManagerCreateReplicationSetApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createTimelineEvent(request?: CreateTimelineEvent.CreateTimelineEventRequestParams, options?: RequestOptions): ApiPromise<CreateTimelineEventOutput, CreateTimelineEvent.CreateTimelineEventError>`
- **Wire**: `POST /createTimelineEvent`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateTimelineEventOutput`
- **Error**: `AmazonIncidentManagerError` with `kind: "api"`, an instance of `CreateTimelineEvent.CreateTimelineEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CreateTimelineEvent.CreateTimelineEventRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CreateTimelineEventRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CreateTimelineEventRequest` | `createTimelineEventRequestSchema` | `src/models/create-timeline-event-request.ts` |
| `CreateTimelineEventOutput` | `createTimelineEventOutputSchema` | `src/models/create-timeline-event-output.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

