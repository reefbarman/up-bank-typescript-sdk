# Attachments

## Overview

### Available Operations

* [list](#list) - List attachments
* [getById](#getbyid) - Retrieve attachment

## list

Retrieve a list of all attachments. The returned list is [paginated](#pagination) and can
be scrolled by following the `next` and `prev` links where present.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listAttachments" method="get" path="/attachments" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.attachments.list();

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { attachmentsList } from "@reefbarman/up-bank-sdk/funcs/attachments-list.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await attachmentsList(upBank);
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("attachmentsList failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListAttachmentsRequest](../../models/operations/list-attachments-request.md)                                                                                       | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ListAttachmentsResponse](../../models/operations/list-attachments-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## getById

Retrieve a specific attachment by providing its unique identifier.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getAttachment" method="get" path="/attachments/{id}" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.attachments.getById({
    id: "3672d7fb-e56d-4c4a-b546-7c11ddb5e5e7",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { attachmentsGetById } from "@reefbarman/up-bank-sdk/funcs/attachments-get-by-id.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await attachmentsGetById(upBank, {
    id: "3672d7fb-e56d-4c4a-b546-7c11ddb5e5e7",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("attachmentsGetById failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetAttachmentRequest](../../models/operations/get-attachment-request.md)                                                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetAttachmentResponse](../../models/get-attachment-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |