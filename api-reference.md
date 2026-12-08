# Reference

> Source: [AmazonIncidentManagerClient](src/client.ts)

## ContactApi

> Source: [ContactApi](src/resources/contact-api.ts)

<details>
<summary><code>createContact(request: ContactApi.CreateContactRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactApi.CreateContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Contacts are either the contacts that Incident Manager engages during an incident or the escalation plans that Incident Manager uses to engage contacts in phases during an incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactApi.createContact({ xAmzTarget: XAmzTarget.SsmContactsCreateContact });
} catch (err) {
  // TODO: Handle 'err' of type ContactApi.CreateContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactApi
  .createContact({ xAmzTarget: XAmzTarget.SsmContactsCreateContact })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactApi.createContact(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactApi.CreateContactError](src/resources/contact-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactApi.createContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactApi.CreateContactError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContact(request: ContactApi.DeleteContactRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactApi.DeleteContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

To remove a contact from Incident Manager, you can delete the contact. However, deleting a contact does not remove it from escalation plans and related response plans. Deleting an escalation plan also does not remove it from all related response plans. To modify an escalation plan, we recommend using the UpdateContact action to specify a different existing contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactApi.deleteContact({ xAmzTarget: XAmzTargetDeleteContact.SsmContactsDeleteContact });
} catch (err) {
  // TODO: Handle 'err' of type ContactApi.DeleteContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactApi
  .deleteContact({ xAmzTarget: XAmzTargetDeleteContact.SsmContactsDeleteContact })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContact](src/models/xamz-target-delete-contact.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactApi.deleteContact(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactApi.DeleteContactError](src/resources/contact-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactApi.deleteContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactApi.DeleteContactError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContact(request: ContactApi.GetContactRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactApi.GetContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the specified contact or escalation plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactApi.getContact({ xAmzTarget: XAmzTargetGetContact.SsmContactsGetContact });
} catch (err) {
  // TODO: Handle 'err' of type ContactApi.GetContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactApi
  .getContact({ xAmzTarget: XAmzTargetGetContact.SsmContactsGetContact })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContact](src/models/xamz-target-get-contact.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactApi.getContact(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactApi.GetContactError](src/resources/contact-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactApi.getContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactApi.GetContactError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContacts(request: ContactApi.ListContactsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactApi.ListContactsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all contacts and escalation plans in Incident Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactApi.listContacts({ xAmzTarget: XAmzTargetListContacts.SsmContactsListContacts });
} catch (err) {
  // TODO: Handle 'err' of type ContactApi.ListContactsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactApi
  .listContacts({ xAmzTarget: XAmzTargetListContacts.SsmContactsListContacts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContacts](src/models/xamz-target-list-contacts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactApi.listContacts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactApi.ListContactsError](src/resources/contact-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactApi.listContacts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactApi.ListContactsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContact(request: ContactApi.UpdateContactRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactApi.UpdateContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the contact or escalation plan specified.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactApi.updateContact({ xAmzTarget: XAmzTargetUpdateContact.SsmContactsUpdateContact });
} catch (err) {
  // TODO: Handle 'err' of type ContactApi.UpdateContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactApi
  .updateContact({ xAmzTarget: XAmzTargetUpdateContact.SsmContactsUpdateContact })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContact](src/models/xamz-target-update-contact.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactApi.updateContact(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactApi.UpdateContactError](src/resources/contact-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactApi.updateContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactApi.UpdateContactError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ContactChannelApi

> Source: [ContactChannelApi](src/resources/contact-channel-api.ts)

<details>
<summary><code>createContactChannel(request: ContactChannelApi.CreateContactChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactChannelApi.CreateContactChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A contact channel is the method that Incident Manager uses to engage your contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactChannelApi.createContactChannel({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi.SsmContactsCreateContactChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactChannelApi.CreateContactChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactChannelApi
  .createContactChannel({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi.SsmContactsCreateContactChannel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSystemsManagerIncidentManagerContactChannelApi](src/models/xamz-target-aws-systems-manager-incident-manager-contact-channel-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactChannelApi.createContactChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactChannelApi.CreateContactChannelError](src/resources/contact-channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactChannelApi.createContactChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactChannelApi.CreateContactChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteContactChannel(request: ContactChannelApi.DeleteContactChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactChannelApi.DeleteContactChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

To stop receiving engagements on a contact channel, you can delete the channel from a contact. Deleting the contact channel does not remove it from the contact's engagement plan, but the stage that includes the channel will be ignored. If you delete the only contact channel for a contact, you'll no longer be able to engage that contact during an incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactChannelApi.deleteContactChannel({
    xAmzTarget: XAmzTargetDeleteContactChannel.SsmContactsDeleteContactChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactChannelApi.DeleteContactChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactChannelApi
  .deleteContactChannel({ xAmzTarget: XAmzTargetDeleteContactChannel.SsmContactsDeleteContactChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteContactChannel](src/models/xamz-target-delete-contact-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactChannelApi.deleteContactChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactChannelApi.DeleteContactChannelError](src/resources/contact-channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactChannelApi.deleteContactChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactChannelApi.DeleteContactChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactChannel(request: ContactChannelApi.GetContactChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactChannelApi.GetContactChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List details about a specific contact channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactChannelApi.getContactChannel({
    xAmzTarget: XAmzTargetGetContactChannel.SsmContactsGetContactChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactChannelApi.GetContactChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactChannelApi
  .getContactChannel({ xAmzTarget: XAmzTargetGetContactChannel.SsmContactsGetContactChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContactChannel](src/models/xamz-target-get-contact-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactChannelApi.getContactChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactChannelApi.GetContactChannelError](src/resources/contact-channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactChannelApi.getContactChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactChannelApi.GetContactChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listContactChannels(request: ContactChannelApi.ListContactChannelsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactChannelApi.ListContactChannelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all contact channels for the specified contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactChannelApi.listContactChannels({
    xAmzTarget: XAmzTargetListContactChannels.SsmContactsListContactChannels,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactChannelApi.ListContactChannelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactChannelApi
  .listContactChannels({ xAmzTarget: XAmzTargetListContactChannels.SsmContactsListContactChannels })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListContactChannels](src/models/xamz-target-list-contact-channels.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactChannelApi.listContactChannels(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactChannelApi.ListContactChannelsError](src/resources/contact-channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactChannelApi.listContactChannels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactChannelApi.ListContactChannelsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateContactChannel(request: ContactChannelApi.UpdateContactChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, ContactChannelApi.UpdateContactChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a contact's contact channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.contactChannelApi.updateContactChannel({
    xAmzTarget: XAmzTargetUpdateContactChannel.SsmContactsUpdateContactChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type ContactChannelApi.UpdateContactChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.contactChannelApi
  .updateContactChannel({ xAmzTarget: XAmzTargetUpdateContactChannel.SsmContactsUpdateContactChannel })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateContactChannel](src/models/xamz-target-update-contact-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.contactChannelApi.updateContactChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ContactChannelApi.UpdateContactChannelError](src/resources/contact-channel-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.contactChannelApi.updateContactChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ContactChannelApi.UpdateContactChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CreateReplicationSet

> Source: [CreateReplicationSet](src/resources/create-replication-set.ts)

<details>
<summary><code>createReplicationSet(request?: CreateReplicationSet.CreateReplicationSetRequestParams, options?: RequestOptions): ApiPromise&lt;CreateReplicationSetOutput, CreateReplicationSet.CreateReplicationSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

A replication set replicates and encrypts your data to the provided Regions with the provided KMS key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createReplicationSet.createReplicationSet();
  // TODO: Handle 'response' of type CreateReplicationSetOutput
} catch (err) {
  // TODO: Handle 'err' of type CreateReplicationSet.CreateReplicationSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createReplicationSet.createReplicationSet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateReplicationSetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateReplicationSetRequest](src/models/create-replication-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createReplicationSet.createReplicationSet(request)`

- **OnSuccess**: <code>[CreateReplicationSetOutput](src/models/create-replication-set-output.ts)</code>
- **OnError**: throws <code>[CreateReplicationSet.CreateReplicationSetError](src/resources/create-replication-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createReplicationSet.createReplicationSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateReplicationSetOutput, CreateReplicationSet.CreateReplicationSetError&gt;</code>, with `result.value` of type <code>[CreateReplicationSetOutput](src/models/create-replication-set-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CreateResponsePlan

> Source: [CreateResponsePlan](src/resources/create-response-plan.ts)

<details>
<summary><code>createResponsePlan(request?: CreateResponsePlan.CreateResponsePlanRequestParams, options?: RequestOptions): ApiPromise&lt;CreateResponsePlanOutput, CreateResponsePlan.CreateResponsePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a response plan that automates the initial response to incidents. A response plan engages contacts, starts chat channel collaboration, and initiates runbooks at the beginning of an incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createResponsePlan.createResponsePlan();
  // TODO: Handle 'response' of type CreateResponsePlanOutput
} catch (err) {
  // TODO: Handle 'err' of type CreateResponsePlan.CreateResponsePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createResponsePlan.createResponsePlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateResponsePlanOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateResponsePlanRequest](src/models/create-response-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createResponsePlan.createResponsePlan(request)`

- **OnSuccess**: <code>[CreateResponsePlanOutput](src/models/create-response-plan-output.ts)</code>
- **OnError**: throws <code>[CreateResponsePlan.CreateResponsePlanError](src/resources/create-response-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createResponsePlan.createResponsePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateResponsePlanOutput, CreateResponsePlan.CreateResponsePlanError&gt;</code>, with `result.value` of type <code>[CreateResponsePlanOutput](src/models/create-response-plan-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CreateTimelineEvent

> Source: [CreateTimelineEvent](src/resources/create-timeline-event.ts)

<details>
<summary><code>createTimelineEvent(request?: CreateTimelineEvent.CreateTimelineEventRequestParams, options?: RequestOptions): ApiPromise&lt;CreateTimelineEventOutput, CreateTimelineEvent.CreateTimelineEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom timeline event on the incident details page of an incident record. Incident Manager automatically creates timeline events that mark key moments during an incident. You can create custom timeline events to mark important events that Incident Manager can detect automatically.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.createTimelineEvent.createTimelineEvent();
  // TODO: Handle 'response' of type CreateTimelineEventOutput
} catch (err) {
  // TODO: Handle 'err' of type CreateTimelineEvent.CreateTimelineEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.createTimelineEvent.createTimelineEvent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTimelineEventOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CreateTimelineEventRequest](src/models/create-timeline-event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.createTimelineEvent.createTimelineEvent(request)`

- **OnSuccess**: <code>[CreateTimelineEventOutput](src/models/create-timeline-event-output.ts)</code>
- **OnError**: throws <code>[CreateTimelineEvent.CreateTimelineEventError](src/resources/create-timeline-event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.createTimelineEvent.createTimelineEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTimelineEventOutput, CreateTimelineEvent.CreateTimelineEventError&gt;</code>, with `result.value` of type <code>[CreateTimelineEventOutput](src/models/create-timeline-event-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeleteIncidentRecord

> Source: [DeleteIncidentRecord](src/resources/delete-incident-record.ts)

<details>
<summary><code>deleteIncidentRecord(request?: DeleteIncidentRecord.DeleteIncidentRecordRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DeleteIncidentRecord.DeleteIncidentRecordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete an incident record from Incident Manager.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteIncidentRecord.deleteIncidentRecord();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DeleteIncidentRecord.DeleteIncidentRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteIncidentRecord.deleteIncidentRecord().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteIncidentRecordRequest](src/models/delete-incident-record-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteIncidentRecord.deleteIncidentRecord(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DeleteIncidentRecord.DeleteIncidentRecordError](src/resources/delete-incident-record.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteIncidentRecord.deleteIncidentRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DeleteIncidentRecord.DeleteIncidentRecordError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeleteResponsePlan

> Source: [DeleteResponsePlan](src/resources/delete-response-plan.ts)

<details>
<summary><code>deleteResponsePlan(request?: DeleteResponsePlan.DeleteResponsePlanRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DeleteResponsePlan.DeleteResponsePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified response plan. Deleting a response plan stops all linked CloudWatch alarms and EventBridge events from creating an incident with this response plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteResponsePlan.deleteResponsePlan();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DeleteResponsePlan.DeleteResponsePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteResponsePlan.deleteResponsePlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteResponsePlanRequest](src/models/delete-response-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteResponsePlan.deleteResponsePlan(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DeleteResponsePlan.DeleteResponsePlanError](src/resources/delete-response-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteResponsePlan.deleteResponsePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DeleteResponsePlan.DeleteResponsePlanError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DeleteTimelineEvent

> Source: [DeleteTimelineEvent](src/resources/delete-timeline-event.ts)

<details>
<summary><code>deleteTimelineEvent(request?: DeleteTimelineEvent.DeleteTimelineEventRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, DeleteTimelineEvent.DeleteTimelineEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a timeline event from an incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteTimelineEvent.deleteTimelineEvent();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type DeleteTimelineEvent.DeleteTimelineEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteTimelineEvent.deleteTimelineEvent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteTimelineEventRequest](src/models/delete-timeline-event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteTimelineEvent.deleteTimelineEvent(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[DeleteTimelineEvent.DeleteTimelineEventError](src/resources/delete-timeline-event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteTimelineEvent.deleteTimelineEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, DeleteTimelineEvent.DeleteTimelineEventError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deletereplicationset

> Source: [Deletereplicationset](src/resources/deletereplicationset.ts)

<details>
<summary><code>deleteReplicationSet(request: Deletereplicationset.DeleteReplicationSetRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Deletereplicationset.DeleteReplicationSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes all Regions in your replication set. Deleting the replication set deletes all Incident Manager data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deletereplicationset.deleteReplicationSet({ arn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Deletereplicationset.DeleteReplicationSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deletereplicationset
  .deleteReplicationSet({ arn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the replication set you're deleting. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deletereplicationset.deleteReplicationSet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Deletereplicationset.DeleteReplicationSetError](src/resources/deletereplicationset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deletereplicationset.deleteReplicationSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Deletereplicationset.DeleteReplicationSetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Deleteresourcepolicy

> Source: [Deleteresourcepolicy](src/resources/deleteresourcepolicy.ts)

<details>
<summary><code>deleteResourcePolicy(request?: Deleteresourcepolicy.DeleteResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Deleteresourcepolicy.DeleteResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the resource policy that Resource Access Manager uses to share your Incident Manager resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.deleteresourcepolicy.deleteResourcePolicy();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Deleteresourcepolicy.DeleteResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.deleteresourcepolicy.deleteResourcePolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteResourcePolicyRequest](src/models/delete-resource-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.deleteresourcepolicy.deleteResourcePolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Deleteresourcepolicy.DeleteResourcePolicyError](src/resources/deleteresourcepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.deleteresourcepolicy.deleteResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Deleteresourcepolicy.DeleteResourcePolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EngagementApi

> Source: [EngagementApi](src/resources/engagement-api.ts)

<details>
<summary><code>describeEngagement(request: EngagementApi.DescribeEngagementRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EngagementApi.DescribeEngagementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Incident Manager uses engagements to engage contacts and escalation plans during an incident. Use this command to describe the engagement that occurred during an incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.engagementApi.describeEngagement({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi.SsmContactsDescribeEngagement,
  });
} catch (err) {
  // TODO: Handle 'err' of type EngagementApi.DescribeEngagementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.engagementApi
  .describeEngagement({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi.SsmContactsDescribeEngagement,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSystemsManagerIncidentManagerEngagementApi](src/models/xamz-target-aws-systems-manager-incident-manager-engagement-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.engagementApi.describeEngagement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EngagementApi.DescribeEngagementError](src/resources/engagement-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.engagementApi.describeEngagement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EngagementApi.DescribeEngagementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEngagements(request: EngagementApi.ListEngagementsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EngagementApi.ListEngagementsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all engagements that have happened in an incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.engagementApi.listEngagements({
    xAmzTarget: XAmzTargetListEngagements.SsmContactsListEngagements,
  });
} catch (err) {
  // TODO: Handle 'err' of type EngagementApi.ListEngagementsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.engagementApi
  .listEngagements({ xAmzTarget: XAmzTargetListEngagements.SsmContactsListEngagements })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEngagements](src/models/xamz-target-list-engagements.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.engagementApi.listEngagements(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EngagementApi.ListEngagementsError](src/resources/engagement-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.engagementApi.listEngagements(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EngagementApi.ListEngagementsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startEngagement(request: EngagementApi.StartEngagementRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EngagementApi.StartEngagementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an engagement to a contact or escalation plan. The engagement engages each contact specified in the incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.engagementApi.startEngagement({
    xAmzTarget: XAmzTargetStartEngagement.SsmContactsStartEngagement,
  });
} catch (err) {
  // TODO: Handle 'err' of type EngagementApi.StartEngagementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.engagementApi
  .startEngagement({ xAmzTarget: XAmzTargetStartEngagement.SsmContactsStartEngagement })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartEngagement](src/models/xamz-target-start-engagement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.engagementApi.startEngagement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EngagementApi.StartEngagementError](src/resources/engagement-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.engagementApi.startEngagement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EngagementApi.StartEngagementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopEngagement(request: EngagementApi.StopEngagementRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, EngagementApi.StopEngagementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops an engagement before it finishes the final stage of the escalation plan or engagement plan. Further contacts aren't engaged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.engagementApi.stopEngagement({
    xAmzTarget: XAmzTargetStopEngagement.SsmContactsStopEngagement,
  });
} catch (err) {
  // TODO: Handle 'err' of type EngagementApi.StopEngagementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.engagementApi
  .stopEngagement({ xAmzTarget: XAmzTargetStopEngagement.SsmContactsStopEngagement })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopEngagement](src/models/xamz-target-stop-engagement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.engagementApi.stopEngagement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[EngagementApi.StopEngagementError](src/resources/engagement-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.engagementApi.stopEngagement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, EngagementApi.StopEngagementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getincidentrecord

> Source: [Getincidentrecord](src/resources/getincidentrecord.ts)

<details>
<summary><code>getIncidentRecord(request: Getincidentrecord.GetIncidentRecordRequest, options?: RequestOptions): ApiPromise&lt;GetIncidentRecordOutput, Getincidentrecord.GetIncidentRecordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the details for the specified incident record.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getincidentrecord.getIncidentRecord({ arn: "some example string" });
  // TODO: Handle 'response' of type GetIncidentRecordOutput
} catch (err) {
  // TODO: Handle 'err' of type Getincidentrecord.GetIncidentRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getincidentrecord.getIncidentRecord({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetIncidentRecordOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the incident record. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getincidentrecord.getIncidentRecord(request)`

- **OnSuccess**: <code>[GetIncidentRecordOutput](src/models/get-incident-record-output.ts)</code>
- **OnError**: throws <code>[Getincidentrecord.GetIncidentRecordError](src/resources/getincidentrecord.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getincidentrecord.getIncidentRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetIncidentRecordOutput, Getincidentrecord.GetIncidentRecordError&gt;</code>, with `result.value` of type <code>[GetIncidentRecordOutput](src/models/get-incident-record-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getreplicationset

> Source: [Getreplicationset](src/resources/getreplicationset.ts)

<details>
<summary><code>getReplicationSet(request: Getreplicationset.GetReplicationSetRequest, options?: RequestOptions): ApiPromise&lt;GetReplicationSetOutput, Getreplicationset.GetReplicationSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieve your Incident Manager replication set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getreplicationset.getReplicationSet({ arn: "some example string" });
  // TODO: Handle 'response' of type GetReplicationSetOutput
} catch (err) {
  // TODO: Handle 'err' of type Getreplicationset.GetReplicationSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getreplicationset.getReplicationSet({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetReplicationSetOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the replication set you want to retrieve. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getreplicationset.getReplicationSet(request)`

- **OnSuccess**: <code>[GetReplicationSetOutput](src/models/get-replication-set-output.ts)</code>
- **OnError**: throws <code>[Getreplicationset.GetReplicationSetError](src/resources/getreplicationset.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getreplicationset.getReplicationSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetReplicationSetOutput, Getreplicationset.GetReplicationSetError&gt;</code>, with `result.value` of type <code>[GetReplicationSetOutput](src/models/get-replication-set-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getresourcepolicies

> Source: [Getresourcepolicies](src/resources/getresourcepolicies.ts)

<details>
<summary><code>getResourcePolicies(request: Getresourcepolicies.GetResourcePoliciesRequestParams, options?: RequestOptions): ApiPromise&lt;GetResourcePoliciesOutput, Getresourcepolicies.GetResourcePoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource policies attached to the specified response plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getresourcepolicies.getResourcePolicies({
    resourceArn: "some example string",
  });
  // TODO: Handle 'response' of type GetResourcePoliciesOutput
} catch (err) {
  // TODO: Handle 'err' of type Getresourcepolicies.GetResourcePoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getresourcepolicies
  .getResourcePolicies({ resourceArn: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResourcePoliciesOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the response plan with the attached resource policy. |
| <code>body?</code> | <code>[GetResourcePoliciesRequest](src/models/get-resource-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getresourcepolicies.getResourcePolicies(request)`

- **OnSuccess**: <code>[GetResourcePoliciesOutput](src/models/get-resource-policies-output.ts)</code>
- **OnError**: throws <code>[Getresourcepolicies.GetResourcePoliciesError](src/resources/getresourcepolicies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getresourcepolicies.getResourcePolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResourcePoliciesOutput, Getresourcepolicies.GetResourcePoliciesError&gt;</code>, with `result.value` of type <code>[GetResourcePoliciesOutput](src/models/get-resource-policies-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Getresponseplan

> Source: [Getresponseplan](src/resources/getresponseplan.ts)

<details>
<summary><code>getResponsePlan(request: Getresponseplan.GetResponsePlanRequest, options?: RequestOptions): ApiPromise&lt;GetResponsePlanOutput, Getresponseplan.GetResponsePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the details of the specified response plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.getresponseplan.getResponsePlan({ arn: "some example string" });
  // TODO: Handle 'response' of type GetResponsePlanOutput
} catch (err) {
  // TODO: Handle 'err' of type Getresponseplan.GetResponsePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.getresponseplan.getResponsePlan({ arn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetResponsePlanOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>arn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the response plan. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.getresponseplan.getResponsePlan(request)`

- **OnSuccess**: <code>[GetResponsePlanOutput](src/models/get-response-plan-output.ts)</code>
- **OnError**: throws <code>[Getresponseplan.GetResponsePlanError](src/resources/getresponseplan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.getresponseplan.getResponsePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetResponsePlanOutput, Getresponseplan.GetResponsePlanError&gt;</code>, with `result.value` of type <code>[GetResponsePlanOutput](src/models/get-response-plan-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Gettimelineevent

> Source: [Gettimelineevent](src/resources/gettimelineevent.ts)

<details>
<summary><code>getTimelineEvent(request: Gettimelineevent.GetTimelineEventRequest, options?: RequestOptions): ApiPromise&lt;GetTimelineEventOutput, Gettimelineevent.GetTimelineEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a timeline event based on its ID and incident record.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gettimelineevent.getTimelineEvent({
    incidentRecordArn: "some example string",
    eventId: "some example string",
  });
  // TODO: Handle 'response' of type GetTimelineEventOutput
} catch (err) {
  // TODO: Handle 'err' of type Gettimelineevent.GetTimelineEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gettimelineevent
  .getTimelineEvent({ incidentRecordArn: "some example string", eventId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetTimelineEventOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>incidentRecordArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the incident that includes the timeline event. |
| <code>eventId</code> | <code>string</code> | The ID of the event. You can get an event's ID when you create it, or by using ListTimelineEvents. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gettimelineevent.getTimelineEvent(request)`

- **OnSuccess**: <code>[GetTimelineEventOutput](src/models/get-timeline-event-output.ts)</code>
- **OnError**: throws <code>[Gettimelineevent.GetTimelineEventError](src/resources/gettimelineevent.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gettimelineevent.getTimelineEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetTimelineEventOutput, Gettimelineevent.GetTimelineEventError&gt;</code>, with `result.value` of type <code>[GetTimelineEventOutput](src/models/get-timeline-event-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListIncidentRecords

> Source: [ListIncidentRecords](src/resources/list-incident-records.ts)

<details>
<summary><code>listIncidentRecords(request?: ListIncidentRecords.ListIncidentRecordsRequestParams, options?: RequestOptions): ApiPromise&lt;ListIncidentRecordsOutput, ListIncidentRecords.ListIncidentRecordsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all incident records in your account. Use this command to retrieve the Amazon Resource Name (ARN) of the incident record you want to update.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listIncidentRecords.listIncidentRecords();
  // TODO: Handle 'response' of type ListIncidentRecordsOutput
} catch (err) {
  // TODO: Handle 'err' of type ListIncidentRecords.ListIncidentRecordsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listIncidentRecords.listIncidentRecords().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIncidentRecordsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListIncidentRecordsRequest](src/models/list-incident-records-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listIncidentRecords.listIncidentRecords(request)`

- **OnSuccess**: <code>[ListIncidentRecordsOutput](src/models/list-incident-records-output.ts)</code>
- **OnError**: throws <code>[ListIncidentRecords.ListIncidentRecordsError](src/resources/list-incident-records.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listIncidentRecords.listIncidentRecords(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIncidentRecordsOutput, ListIncidentRecords.ListIncidentRecordsError&gt;</code>, with `result.value` of type <code>[ListIncidentRecordsOutput](src/models/list-incident-records-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListRelatedItems

> Source: [ListRelatedItems](src/resources/list-related-items.ts)

<details>
<summary><code>listRelatedItems(request?: ListRelatedItems.ListRelatedItemsRequestParams, options?: RequestOptions): ApiPromise&lt;ListRelatedItemsOutput, ListRelatedItems.ListRelatedItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List all related items for an incident record.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listRelatedItems.listRelatedItems();
  // TODO: Handle 'response' of type ListRelatedItemsOutput
} catch (err) {
  // TODO: Handle 'err' of type ListRelatedItems.ListRelatedItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listRelatedItems.listRelatedItems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListRelatedItemsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListRelatedItemsRequest](src/models/list-related-items-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listRelatedItems.listRelatedItems(request)`

- **OnSuccess**: <code>[ListRelatedItemsOutput](src/models/list-related-items-output.ts)</code>
- **OnError**: throws <code>[ListRelatedItems.ListRelatedItemsError](src/resources/list-related-items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listRelatedItems.listRelatedItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListRelatedItemsOutput, ListRelatedItems.ListRelatedItemsError&gt;</code>, with `result.value` of type <code>[ListRelatedItemsOutput](src/models/list-related-items-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListReplicationSets

> Source: [ListReplicationSets](src/resources/list-replication-sets.ts)

<details>
<summary><code>listReplicationSets(request?: ListReplicationSets.ListReplicationSetsRequestParams, options?: RequestOptions): ApiPromise&lt;ListReplicationSetsOutput, ListReplicationSets.ListReplicationSetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists details about the replication set configured in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listReplicationSets.listReplicationSets();
  // TODO: Handle 'response' of type ListReplicationSetsOutput
} catch (err) {
  // TODO: Handle 'err' of type ListReplicationSets.ListReplicationSetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listReplicationSets.listReplicationSets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListReplicationSetsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListReplicationSetsRequest](src/models/list-replication-sets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listReplicationSets.listReplicationSets(request)`

- **OnSuccess**: <code>[ListReplicationSetsOutput](src/models/list-replication-sets-output.ts)</code>
- **OnError**: throws <code>[ListReplicationSets.ListReplicationSetsError](src/resources/list-replication-sets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listReplicationSets.listReplicationSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListReplicationSetsOutput, ListReplicationSets.ListReplicationSetsError&gt;</code>, with `result.value` of type <code>[ListReplicationSetsOutput](src/models/list-replication-sets-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListResponsePlans

> Source: [ListResponsePlans](src/resources/list-response-plans.ts)

<details>
<summary><code>listResponsePlans(request?: ListResponsePlans.ListResponsePlansRequestParams, options?: RequestOptions): ApiPromise&lt;ListResponsePlansOutput, ListResponsePlans.ListResponsePlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all response plans in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listResponsePlans.listResponsePlans();
  // TODO: Handle 'response' of type ListResponsePlansOutput
} catch (err) {
  // TODO: Handle 'err' of type ListResponsePlans.ListResponsePlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listResponsePlans.listResponsePlans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListResponsePlansOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListResponsePlansRequest](src/models/list-response-plans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listResponsePlans.listResponsePlans(request)`

- **OnSuccess**: <code>[ListResponsePlansOutput](src/models/list-response-plans-output.ts)</code>
- **OnError**: throws <code>[ListResponsePlans.ListResponsePlansError](src/resources/list-response-plans.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listResponsePlans.listResponsePlans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListResponsePlansOutput, ListResponsePlans.ListResponsePlansError&gt;</code>, with `result.value` of type <code>[ListResponsePlansOutput](src/models/list-response-plans-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ListTimelineEvents

> Source: [ListTimelineEvents](src/resources/list-timeline-events.ts)

<details>
<summary><code>listTimelineEvents(request?: ListTimelineEvents.ListTimelineEventsRequestParams, options?: RequestOptions): ApiPromise&lt;ListTimelineEventsOutput, ListTimelineEvents.ListTimelineEventsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists timeline events for the specified incident record.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.listTimelineEvents.listTimelineEvents();
  // TODO: Handle 'response' of type ListTimelineEventsOutput
} catch (err) {
  // TODO: Handle 'err' of type ListTimelineEvents.ListTimelineEventsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.listTimelineEvents.listTimelineEvents().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTimelineEventsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListTimelineEventsRequest](src/models/list-timeline-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.listTimelineEvents.listTimelineEvents(request)`

- **OnSuccess**: <code>[ListTimelineEventsOutput](src/models/list-timeline-events-output.ts)</code>
- **OnError**: throws <code>[ListTimelineEvents.ListTimelineEventsError](src/resources/list-timeline-events.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.listTimelineEvents.listTimelineEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTimelineEventsOutput, ListTimelineEvents.ListTimelineEventsError&gt;</code>, with `result.value` of type <code>[ListTimelineEventsOutput](src/models/list-timeline-events-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>activateContactChannel(request: Operations.ActivateContactChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ActivateContactChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates a contact's contact channel. Incident Manager can't engage a contact until the contact channel has been activated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.activateContactChannel({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi.SsmContactsActivateContactChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ActivateContactChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .activateContactChannel({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi.SsmContactsActivateContactChannel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSystemsManagerIncidentManagerOperationsApi](src/models/xamz-target-aws-systems-manager-incident-manager-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.activateContactChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ActivateContactChannelError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.activateContactChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ActivateContactChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetIncidentFindings(request?: Operations.BatchGetIncidentFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;BatchGetIncidentFindingsOutput, Operations.BatchGetIncidentFindingsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves details about all specified findings for an incident, including descriptive details about each finding. A finding represents a recent application environment change made by an CodeDeploy deployment or an CloudFormation stack creation or update that can be investigated as a potential cause of the incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.batchGetIncidentFindings();
  // TODO: Handle 'response' of type BatchGetIncidentFindingsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchGetIncidentFindingsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.batchGetIncidentFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetIncidentFindingsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[BatchGetIncidentFindingsRequest](src/models/batch-get-incident-findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchGetIncidentFindings(request)`

- **OnSuccess**: <code>[BatchGetIncidentFindingsOutput](src/models/batch-get-incident-findings-output.ts)</code>
- **OnError**: throws <code>[Operations.BatchGetIncidentFindingsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchGetIncidentFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetIncidentFindingsOutput, Operations.BatchGetIncidentFindingsApiError&gt;</code>, with `result.value` of type <code>[BatchGetIncidentFindingsOutput](src/models/batch-get-incident-findings-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deactivateContactChannel(request: Operations.DeactivateContactChannelRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeactivateContactChannelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

To no longer receive Incident Manager engagements to a contact channel, you can deactivate the channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deactivateContactChannel({
    xAmzTarget: XAmzTargetDeactivateContactChannel.SsmContactsDeactivateContactChannel,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeactivateContactChannelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .deactivateContactChannel({
    xAmzTarget: XAmzTargetDeactivateContactChannel.SsmContactsDeactivateContactChannel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeactivateContactChannel](src/models/xamz-target-deactivate-contact-channel.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deactivateContactChannel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeactivateContactChannelError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deactivateContactChannel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeactivateContactChannelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getContactPolicy(request: Operations.GetContactPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetContactPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the resource policies attached to the specified contact or escalation plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getContactPolicy({
    xAmzTarget: XAmzTargetGetContactPolicy.SsmContactsGetContactPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetContactPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getContactPolicy({ xAmzTarget: XAmzTargetGetContactPolicy.SsmContactsGetContactPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetContactPolicy](src/models/xamz-target-get-contact-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getContactPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetContactPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getContactPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetContactPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIncidentFindings(request?: Operations.ListIncidentFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;ListIncidentFindingsOutput, Operations.ListIncidentFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of the IDs of findings, plus their last modified times, that have been identified for a specified incident. A finding represents a recent application environment change made by an CloudFormation stack creation or update or an CodeDeploy deployment that can be investigated as a potential cause of the incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listIncidentFindings();
  // TODO: Handle 'response' of type ListIncidentFindingsOutput
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListIncidentFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listIncidentFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListIncidentFindingsOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ListIncidentFindingsRequest](src/models/list-incident-findings-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listIncidentFindings(request)`

- **OnSuccess**: <code>[ListIncidentFindingsOutput](src/models/list-incident-findings-output.ts)</code>
- **OnError**: throws <code>[Operations.ListIncidentFindingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listIncidentFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListIncidentFindingsOutput, Operations.ListIncidentFindingsError&gt;</code>, with `result.value` of type <code>[ListIncidentFindingsOutput](src/models/list-incident-findings-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPageReceipts(request: Operations.ListPageReceiptsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPageReceiptsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the engagements to contact channels that have been acknowledged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPageReceipts({
    xAmzTarget: XAmzTargetListPageReceipts.SsmContactsListPageReceipts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPageReceiptsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPageReceipts({ xAmzTarget: XAmzTargetListPageReceipts.SsmContactsListPageReceipts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPageReceipts](src/models/xamz-target-list-page-receipts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPageReceipts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPageReceiptsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPageReceipts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPageReceiptsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPageResolutions(request: Operations.ListPageResolutionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPageResolutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the resolution path of an engagement. For example, the escalation plan engaged in an incident might target an on-call schedule that includes several contacts in a rotation, but just one contact on-call when the incident starts. The resolution path indicates the hierarchy of escalation plan > on-call schedule > contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPageResolutions({
    xAmzTarget: XAmzTargetListPageResolutions.SsmContactsListPageResolutions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPageResolutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPageResolutions({ xAmzTarget: XAmzTargetListPageResolutions.SsmContactsListPageResolutions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPageResolutions](src/models/xamz-target-list-page-resolutions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPageResolutions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPageResolutionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPageResolutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPageResolutionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPreviewRotationShifts(request: Operations.ListPreviewRotationShiftsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListPreviewRotationShiftsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of shifts based on rotation configuration parameters. The Incident Manager primarily uses this operation to populate the Preview calendar. It is not typically run by end users.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listPreviewRotationShifts({
    xAmzTarget: XAmzTargetListPreviewRotationShifts.SsmContactsListPreviewRotationShifts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListPreviewRotationShiftsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listPreviewRotationShifts({
    xAmzTarget: XAmzTargetListPreviewRotationShifts.SsmContactsListPreviewRotationShifts,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPreviewRotationShifts](src/models/xamz-target-list-preview-rotation-shifts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listPreviewRotationShifts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListPreviewRotationShiftsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listPreviewRotationShifts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListPreviewRotationShiftsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRotationShifts(request: Operations.ListRotationShiftsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRotationShiftsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of shifts generated by an existing rotation in the system.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRotationShifts({
    xAmzTarget: XAmzTargetListRotationShifts.SsmContactsListRotationShifts,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRotationShiftsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRotationShifts({ xAmzTarget: XAmzTargetListRotationShifts.SsmContactsListRotationShifts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRotationShifts](src/models/xamz-target-list-rotation-shifts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRotationShifts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRotationShiftsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRotationShifts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRotationShiftsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putContactPolicy(request: Operations.PutContactPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PutContactPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a resource policy to the specified contact or escalation plan. The resource policy is used to share the contact or escalation plan using Resource Access Manager (RAM). For more information about cross-account sharing, see Setting up cross-account functionality.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.putContactPolicy({
    xAmzTarget: XAmzTargetPutContactPolicy.SsmContactsPutContactPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PutContactPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .putContactPolicy({ xAmzTarget: XAmzTargetPutContactPolicy.SsmContactsPutContactPolicy })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetPutContactPolicy](src/models/xamz-target-put-contact-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.putContactPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PutContactPolicyError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.putContactPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PutContactPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendActivationCode(request: Operations.SendActivationCodeRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SendActivationCodeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends an activation code to a contact channel. The contact can use this code to activate the contact channel in the console or with the ActivateChannel operation. Incident Manager can't engage a contact channel until it has been activated.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.sendActivationCode({
    xAmzTarget: XAmzTargetSendActivationCode.SsmContactsSendActivationCode,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SendActivationCodeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .sendActivationCode({ xAmzTarget: XAmzTargetSendActivationCode.SsmContactsSendActivationCode })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSendActivationCode](src/models/xamz-target-send-activation-code.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.sendActivationCode(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SendActivationCodeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.sendActivationCode(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SendActivationCodeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## PageApi

> Source: [PageApi](src/resources/page-api.ts)

<details>
<summary><code>acceptPage(request: PageApi.AcceptPageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PageApi.AcceptPageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Used to acknowledge an engagement to a contact channel during an incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pageApi.acceptPage({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerPageApi.SsmContactsAcceptPage,
  });
} catch (err) {
  // TODO: Handle 'err' of type PageApi.AcceptPageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pageApi
  .acceptPage({ xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerPageApi.SsmContactsAcceptPage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSystemsManagerIncidentManagerPageApi](src/models/xamz-target-aws-systems-manager-incident-manager-page-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pageApi.acceptPage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PageApi.AcceptPageError](src/resources/page-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pageApi.acceptPage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PageApi.AcceptPageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePage(request: PageApi.DescribePageRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PageApi.DescribePageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists details of the engagement to a contact channel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pageApi.describePage({ xAmzTarget: XAmzTargetDescribePage.SsmContactsDescribePage });
} catch (err) {
  // TODO: Handle 'err' of type PageApi.DescribePageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pageApi
  .describePage({ xAmzTarget: XAmzTargetDescribePage.SsmContactsDescribePage })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePage](src/models/xamz-target-describe-page.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pageApi.describePage(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PageApi.DescribePageError](src/resources/page-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pageApi.describePage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PageApi.DescribePageError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPagesByContact(request: PageApi.ListPagesByContactRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PageApi.ListPagesByContactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the engagements to a contact's contact channels.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pageApi.listPagesByContact({
    xAmzTarget: XAmzTargetListPagesByContact.SsmContactsListPagesByContact,
  });
} catch (err) {
  // TODO: Handle 'err' of type PageApi.ListPagesByContactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pageApi
  .listPagesByContact({ xAmzTarget: XAmzTargetListPagesByContact.SsmContactsListPagesByContact })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPagesByContact](src/models/xamz-target-list-pages-by-contact.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pageApi.listPagesByContact(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PageApi.ListPagesByContactError](src/resources/page-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pageApi.listPagesByContact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PageApi.ListPagesByContactError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPagesByEngagement(request: PageApi.ListPagesByEngagementRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, PageApi.ListPagesByEngagementError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the engagements to contact channels that occurred by engaging a contact.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.pageApi.listPagesByEngagement({
    xAmzTarget: XAmzTargetListPagesByEngagement.SsmContactsListPagesByEngagement,
  });
} catch (err) {
  // TODO: Handle 'err' of type PageApi.ListPagesByEngagementError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pageApi
  .listPagesByEngagement({ xAmzTarget: XAmzTargetListPagesByEngagement.SsmContactsListPagesByEngagement })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListPagesByEngagement](src/models/xamz-target-list-pages-by-engagement.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pageApi.listPagesByEngagement(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[PageApi.ListPagesByEngagementError](src/resources/page-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pageApi.listPagesByEngagement(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, PageApi.ListPagesByEngagementError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Putresourcepolicy

> Source: [Putresourcepolicy](src/resources/putresourcepolicy.ts)

<details>
<summary><code>putResourcePolicy(request?: Putresourcepolicy.PutResourcePolicyRequestParams, options?: RequestOptions): ApiPromise&lt;PutResourcePolicyOutput, Putresourcepolicy.PutResourcePolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a resource policy to the specified response plan. The resource policy is used to share the response plan using Resource Access Manager (RAM). For more information about cross-account sharing, see Cross-Region and cross-account incident management.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.putresourcepolicy.putResourcePolicy();
  // TODO: Handle 'response' of type PutResourcePolicyOutput
} catch (err) {
  // TODO: Handle 'err' of type Putresourcepolicy.PutResourcePolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.putresourcepolicy.putResourcePolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutResourcePolicyOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PutResourcePolicyRequest](src/models/put-resource-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.putresourcepolicy.putResourcePolicy(request)`

- **OnSuccess**: <code>[PutResourcePolicyOutput](src/models/put-resource-policy-output.ts)</code>
- **OnError**: throws <code>[Putresourcepolicy.PutResourcePolicyError](src/resources/putresourcepolicy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.putresourcepolicy.putResourcePolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutResourcePolicyOutput, Putresourcepolicy.PutResourcePolicyError&gt;</code>, with `result.value` of type <code>[PutResourcePolicyOutput](src/models/put-resource-policy-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RotationApi

> Source: [RotationApi](src/resources/rotation-api.ts)

<details>
<summary><code>createRotation(request: RotationApi.CreateRotationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationApi.CreateRotationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a rotation in an on-call schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationApi.createRotation({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerRotationApi.SsmContactsCreateRotation,
  });
} catch (err) {
  // TODO: Handle 'err' of type RotationApi.CreateRotationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationApi
  .createRotation({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerRotationApi.SsmContactsCreateRotation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSystemsManagerIncidentManagerRotationApi](src/models/xamz-target-aws-systems-manager-incident-manager-rotation-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationApi.createRotation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationApi.CreateRotationError](src/resources/rotation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationApi.createRotation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationApi.CreateRotationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRotation(request: RotationApi.DeleteRotationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationApi.DeleteRotationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a rotation from the system. If a rotation belongs to more than one on-call schedule, this operation deletes it from all of them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationApi.deleteRotation({ xAmzTarget: XAmzTargetDeleteRotation.SsmContactsDeleteRotation });
} catch (err) {
  // TODO: Handle 'err' of type RotationApi.DeleteRotationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationApi
  .deleteRotation({ xAmzTarget: XAmzTargetDeleteRotation.SsmContactsDeleteRotation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRotation](src/models/xamz-target-delete-rotation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationApi.deleteRotation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationApi.DeleteRotationError](src/resources/rotation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationApi.deleteRotation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationApi.DeleteRotationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRotation(request: RotationApi.GetRotationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationApi.GetRotationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an on-call rotation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationApi.getRotation({ xAmzTarget: XAmzTargetGetRotation.SsmContactsGetRotation });
} catch (err) {
  // TODO: Handle 'err' of type RotationApi.GetRotationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationApi
  .getRotation({ xAmzTarget: XAmzTargetGetRotation.SsmContactsGetRotation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRotation](src/models/xamz-target-get-rotation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationApi.getRotation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationApi.GetRotationError](src/resources/rotation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationApi.getRotation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationApi.GetRotationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRotations(request: RotationApi.ListRotationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationApi.ListRotationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of on-call rotations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationApi.listRotations({ xAmzTarget: XAmzTargetListRotations.SsmContactsListRotations });
} catch (err) {
  // TODO: Handle 'err' of type RotationApi.ListRotationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationApi
  .listRotations({ xAmzTarget: XAmzTargetListRotations.SsmContactsListRotations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRotations](src/models/xamz-target-list-rotations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationApi.listRotations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationApi.ListRotationsError](src/resources/rotation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationApi.listRotations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationApi.ListRotationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRotation(request: RotationApi.UpdateRotationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationApi.UpdateRotationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the information specified for an on-call rotation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationApi.updateRotation({ xAmzTarget: XAmzTargetUpdateRotation.SsmContactsUpdateRotation });
} catch (err) {
  // TODO: Handle 'err' of type RotationApi.UpdateRotationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationApi
  .updateRotation({ xAmzTarget: XAmzTargetUpdateRotation.SsmContactsUpdateRotation })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRotation](src/models/xamz-target-update-rotation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationApi.updateRotation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationApi.UpdateRotationError](src/resources/rotation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationApi.updateRotation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationApi.UpdateRotationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## RotationOverrideApi

> Source: [RotationOverrideApi](src/resources/rotation-override-api.ts)

<details>
<summary><code>createRotationOverride(request: RotationOverrideApi.CreateRotationOverrideRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationOverrideApi.CreateRotationOverrideError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an override for a rotation in an on-call schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationOverrideApi.createRotationOverride({
    xAmzTarget:
      XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi.SsmContactsCreateRotationOverride,
  });
} catch (err) {
  // TODO: Handle 'err' of type RotationOverrideApi.CreateRotationOverrideError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationOverrideApi
  .createRotationOverride({
    xAmzTarget:
      XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi.SsmContactsCreateRotationOverride,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSystemsManagerIncidentManagerRotationOverrideApi](src/models/xamz-target-aws-systems-manager-incident-manager-rotation-override-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationOverrideApi.createRotationOverride(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationOverrideApi.CreateRotationOverrideError](src/resources/rotation-override-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationOverrideApi.createRotationOverride(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationOverrideApi.CreateRotationOverrideError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteRotationOverride(request: RotationOverrideApi.DeleteRotationOverrideRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationOverrideApi.DeleteRotationOverrideError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing override for an on-call rotation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationOverrideApi.deleteRotationOverride({
    xAmzTarget: XAmzTargetDeleteRotationOverride.SsmContactsDeleteRotationOverride,
  });
} catch (err) {
  // TODO: Handle 'err' of type RotationOverrideApi.DeleteRotationOverrideError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationOverrideApi
  .deleteRotationOverride({ xAmzTarget: XAmzTargetDeleteRotationOverride.SsmContactsDeleteRotationOverride })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteRotationOverride](src/models/xamz-target-delete-rotation-override.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationOverrideApi.deleteRotationOverride(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationOverrideApi.DeleteRotationOverrideError](src/resources/rotation-override-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationOverrideApi.deleteRotationOverride(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationOverrideApi.DeleteRotationOverrideError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getRotationOverride(request: RotationOverrideApi.GetRotationOverrideRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationOverrideApi.GetRotationOverrideError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an override to an on-call rotation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationOverrideApi.getRotationOverride({
    xAmzTarget: XAmzTargetGetRotationOverride.SsmContactsGetRotationOverride,
  });
} catch (err) {
  // TODO: Handle 'err' of type RotationOverrideApi.GetRotationOverrideError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationOverrideApi
  .getRotationOverride({ xAmzTarget: XAmzTargetGetRotationOverride.SsmContactsGetRotationOverride })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetRotationOverride](src/models/xamz-target-get-rotation-override.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationOverrideApi.getRotationOverride(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationOverrideApi.GetRotationOverrideError](src/resources/rotation-override-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationOverrideApi.getRotationOverride(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationOverrideApi.GetRotationOverrideError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRotationOverrides(request: RotationOverrideApi.ListRotationOverridesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, RotationOverrideApi.ListRotationOverridesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of overrides currently specified for an on-call rotation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.rotationOverrideApi.listRotationOverrides({
    xAmzTarget: XAmzTargetListRotationOverrides.SsmContactsListRotationOverrides,
  });
} catch (err) {
  // TODO: Handle 'err' of type RotationOverrideApi.ListRotationOverridesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.rotationOverrideApi
  .listRotationOverrides({ xAmzTarget: XAmzTargetListRotationOverrides.SsmContactsListRotationOverrides })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRotationOverrides](src/models/xamz-target-list-rotation-overrides.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.rotationOverrideApi.listRotationOverrides(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[RotationOverrideApi.ListRotationOverridesError](src/resources/rotation-override-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.rotationOverrideApi.listRotationOverrides(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, RotationOverrideApi.ListRotationOverridesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StartIncident

> Source: [StartIncident](src/resources/start-incident.ts)

<details>
<summary><code>startIncident(request?: StartIncident.StartIncidentRequestParams, options?: RequestOptions): ApiPromise&lt;StartIncidentOutput, StartIncident.StartIncidentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Used to start an incident from CloudWatch alarms, EventBridge events, or manually.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.startIncident.startIncident();
  // TODO: Handle 'response' of type StartIncidentOutput
} catch (err) {
  // TODO: Handle 'err' of type StartIncident.StartIncidentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.startIncident.startIncident().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartIncidentOutput
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StartIncidentRequest](src/models/start-incident-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.startIncident.startIncident(request)`

- **OnSuccess**: <code>[StartIncidentOutput](src/models/start-incident-output.ts)</code>
- **OnError**: throws <code>[StartIncident.StartIncidentError](src/resources/start-incident.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.startIncident.startIncident(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartIncidentOutput, StartIncident.StartIncidentError&gt;</code>, with `result.value` of type <code>[StartIncidentOutput](src/models/start-incident-output.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags that are attached to the specified response plan or incident.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the response plan or incident. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResourceAwsSystemsManagerIncidentManagerTagsApi(request: Tags.ListTagsForResourceAwsSystemsManagerIncidentManagerTagsApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsForResourceAwsSystemsManagerIncidentManagerTagsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the tags of a contact, escalation plan, rotation, or on-call schedule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsForResourceAwsSystemsManagerIncidentManagerTagsApi({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerTagsApi.SsmContactsListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceAwsSystemsManagerIncidentManagerTagsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResourceAwsSystemsManagerIncidentManagerTagsApi({
    xAmzTarget: XAmzTargetAwsSystemsManagerIncidentManagerTagsApi.SsmContactsListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsSystemsManagerIncidentManagerTagsApi](src/models/xamz-target-aws-systems-manager-incident-manager-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResourceAwsSystemsManagerIncidentManagerTagsApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceAwsSystemsManagerIncidentManagerTagsApiError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResourceAwsSystemsManagerIncidentManagerTagsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsForResourceAwsSystemsManagerIncidentManagerTagsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds a tag to a response plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the response plan you're adding the tags to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the response plan you're removing a tag from. |
| <code>tagKeys</code> | <code>string[]</code> | The name of the tag to remove from the response plan. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UpdateDeletionProtection

> Source: [UpdateDeletionProtection](src/resources/update-deletion-protection.ts)

<details>
<summary><code>updateDeletionProtection(request?: UpdateDeletionProtection.UpdateDeletionProtectionRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, UpdateDeletionProtection.UpdateDeletionProtectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update deletion protection to either allow or deny deletion of the final Region in a replication set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateDeletionProtection.updateDeletionProtection();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type UpdateDeletionProtection.UpdateDeletionProtectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateDeletionProtection.updateDeletionProtection().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateDeletionProtectionRequest](src/models/update-deletion-protection-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateDeletionProtection.updateDeletionProtection(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[UpdateDeletionProtection.UpdateDeletionProtectionError](src/resources/update-deletion-protection.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateDeletionProtection.updateDeletionProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, UpdateDeletionProtection.UpdateDeletionProtectionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UpdateIncidentRecord

> Source: [UpdateIncidentRecord](src/resources/update-incident-record.ts)

<details>
<summary><code>updateIncidentRecord(request?: UpdateIncidentRecord.UpdateIncidentRecordRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, UpdateIncidentRecord.UpdateIncidentRecordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Update the details of an incident record. You can use this operation to update an incident record from the defined chat channel. For more information about using actions in chat channels, see Interacting through chat.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateIncidentRecord.updateIncidentRecord();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type UpdateIncidentRecord.UpdateIncidentRecordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateIncidentRecord.updateIncidentRecord().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateIncidentRecordRequest](src/models/update-incident-record-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateIncidentRecord.updateIncidentRecord(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[UpdateIncidentRecord.UpdateIncidentRecordError](src/resources/update-incident-record.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateIncidentRecord.updateIncidentRecord(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, UpdateIncidentRecord.UpdateIncidentRecordError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UpdateRelatedItems

> Source: [UpdateRelatedItems](src/resources/update-related-items.ts)

<details>
<summary><code>updateRelatedItems(request?: UpdateRelatedItems.UpdateRelatedItemsRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, UpdateRelatedItems.UpdateRelatedItemsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add or remove related items from the related items tab of an incident record.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateRelatedItems.updateRelatedItems();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type UpdateRelatedItems.UpdateRelatedItemsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateRelatedItems.updateRelatedItems().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateRelatedItemsRequest](src/models/update-related-items-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateRelatedItems.updateRelatedItems(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[UpdateRelatedItems.UpdateRelatedItemsError](src/resources/update-related-items.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateRelatedItems.updateRelatedItems(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, UpdateRelatedItems.UpdateRelatedItemsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UpdateReplicationSet

> Source: [UpdateReplicationSet](src/resources/update-replication-set.ts)

<details>
<summary><code>updateReplicationSet(request?: UpdateReplicationSet.UpdateReplicationSetRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, UpdateReplicationSet.UpdateReplicationSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add or delete Regions from your replication set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateReplicationSet.updateReplicationSet();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type UpdateReplicationSet.UpdateReplicationSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateReplicationSet.updateReplicationSet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateReplicationSetRequest](src/models/update-replication-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateReplicationSet.updateReplicationSet(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[UpdateReplicationSet.UpdateReplicationSetError](src/resources/update-replication-set.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateReplicationSet.updateReplicationSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, UpdateReplicationSet.UpdateReplicationSetError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UpdateResponsePlan

> Source: [UpdateResponsePlan](src/resources/update-response-plan.ts)

<details>
<summary><code>updateResponsePlan(request?: UpdateResponsePlan.UpdateResponsePlanRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, UpdateResponsePlan.UpdateResponsePlanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the specified response plan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateResponsePlan.updateResponsePlan();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type UpdateResponsePlan.UpdateResponsePlanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateResponsePlan.updateResponsePlan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateResponsePlanRequest](src/models/update-response-plan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateResponsePlan.updateResponsePlan(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[UpdateResponsePlan.UpdateResponsePlanError](src/resources/update-response-plan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateResponsePlan.updateResponsePlan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, UpdateResponsePlan.UpdateResponsePlanError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UpdateTimelineEvent

> Source: [UpdateTimelineEvent](src/resources/update-timeline-event.ts)

<details>
<summary><code>updateTimelineEvent(request?: UpdateTimelineEvent.UpdateTimelineEventRequestParams, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, UpdateTimelineEvent.UpdateTimelineEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a timeline event. You can update events of type Custom Event.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.updateTimelineEvent.updateTimelineEvent();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type UpdateTimelineEvent.UpdateTimelineEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.updateTimelineEvent.updateTimelineEvent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateTimelineEventRequest](src/models/update-timeline-event-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.updateTimelineEvent.updateTimelineEvent(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[UpdateTimelineEvent.UpdateTimelineEventError](src/resources/update-timeline-event.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.updateTimelineEvent.updateTimelineEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, UpdateTimelineEvent.UpdateTimelineEventError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIncidentManagerError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

