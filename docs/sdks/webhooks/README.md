# Webhooks

## Overview

### Available Operations

* [list](#list) - List webhooks
* [create](#create) - Create webhook
* [getById](#getbyid) - Retrieve webhook
* [delete](#delete) - Delete webhook
* [ping](#ping) - Ping webhook
* [listLogs](#listlogs) - List webhook logs

## list

Retrieve a list of configured webhooks. The returned list is
[paginated](#pagination) and can be scrolled by following the `next`
and `prev` links where present. Results are ordered oldest first to
newest last.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listWebhooks" method="get" path="/webhooks" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.webhooks.list({
    pageSize: 30,
  });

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
import { webhooksList } from "@reefbarman/up-bank-sdk/funcs/webhooks-list.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await webhooksList(upBank, {
    pageSize: 30,
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("webhooksList failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListWebhooksRequest](../../models/operations/list-webhooks-request.md)                                                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ListWebhooksResponse](../../models/operations/list-webhooks-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## create

Create a new webhook with a given URL. The URL will receive webhook
events as JSON-encoded `POST` requests. The URL must respond with a HTTP
`200` status on success.

There is currently a limit of 10 webhooks at any given time. Once this
limit is reached, existing webhooks will need to be deleted before new
webhooks can be created.

Event delivery is retried with exponential backoff if the URL is
unreachable or it does not respond with a `200` status. The response
includes a `secretKey` attribute, which is used to sign requests sent to
the webhook URL. It will not be returned from any other endpoints within
the Up API. If the `secretKey` is lost, simply create a new webhook with
the same URL, capture its `secretKey` and then delete the original
webhook. See [Handling webhook events](#callback_post_webhookURL) for
details on how to process webhook events.

It is probably a good idea to test the webhook by
[sending it a `PING` event](#post_webhooks_webhookId_ping) after creating
it.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="createWebhook" method="post" path="/webhooks" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.webhooks.create({
    data: {
      attributes: {
        url: "https://experienced-sailor.biz/",
      },
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { webhooksCreate } from "@reefbarman/up-bank-sdk/funcs/webhooks-create.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await webhooksCreate(upBank, {
    data: {
      attributes: {
        url: "https://experienced-sailor.biz/",
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("webhooksCreate failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [models.CreateWebhookRequest](../../models/create-webhook-request.md)                                                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.CreateWebhookResponse](../../models/create-webhook-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## getById

Retrieve a specific webhook by providing its unique identifier.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getWebhook" method="get" path="/webhooks/{id}" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.webhooks.getById({
    id: "48984142-bb60-4fd9-8db2-ed72cfc2a0ba",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { webhooksGetById } from "@reefbarman/up-bank-sdk/funcs/webhooks-get-by-id.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await webhooksGetById(upBank, {
    id: "48984142-bb60-4fd9-8db2-ed72cfc2a0ba",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("webhooksGetById failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetWebhookRequest](../../models/operations/get-webhook-request.md)                                                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetWebhookResponse](../../models/get-webhook-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## delete

Delete a specific webhook by providing its unique identifier. Once
deleted, webhook events will no longer be sent to the configured URL.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="deleteWebhook" method="delete" path="/webhooks/{id}" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  await upBank.webhooks.delete({
    id: "be530308-60e2-489b-9c73-ab0db6fd132d",
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { webhooksDelete } from "@reefbarman/up-bank-sdk/funcs/webhooks-delete.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await webhooksDelete(upBank, {
    id: "be530308-60e2-489b-9c73-ab0db6fd132d",
  });
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("webhooksDelete failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.DeleteWebhookRequest](../../models/operations/delete-webhook-request.md)                                                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<void\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## ping

Send a `PING` event to a webhook by providing its unique identifier.
This is useful for testing and debugging purposes. The event is delivered
asynchronously and its data is returned in the response to this request.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="pingWebhook" method="post" path="/webhooks/{webhookId}/ping" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.webhooks.ping({
    webhookId: "ca59a175-79fa-4467-867f-b0cf582ee6bd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { webhooksPing } from "@reefbarman/up-bank-sdk/funcs/webhooks-ping.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await webhooksPing(upBank, {
    webhookId: "ca59a175-79fa-4467-867f-b0cf582ee6bd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("webhooksPing failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.PingWebhookRequest](../../models/operations/ping-webhook-request.md)                                                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.WebhookEventCallback](../../models/webhook-event-callback.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## listLogs

Retrieve a list of delivery logs for a webhook by providing its unique
identifier. This is useful for analysis and debugging purposes. The
returned list is [paginated](#pagination) and can be scrolled by
following the `next` and `prev` links where present. Results are ordered
newest first to oldest last. Logs may be automatically purged after a
period of time.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listWebhookLogs" method="get" path="/webhooks/{webhookId}/logs" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.webhooks.listLogs({
    webhookId: "e579c0fe-62e7-47de-b436-4b1dfe110b35",
    pageSize: 30,
  });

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
import { webhooksListLogs } from "@reefbarman/up-bank-sdk/funcs/webhooks-list-logs.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await webhooksListLogs(upBank, {
    webhookId: "e579c0fe-62e7-47de-b436-4b1dfe110b35",
    pageSize: 30,
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("webhooksListLogs failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListWebhookLogsRequest](../../models/operations/list-webhook-logs-request.md)                                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ListWebhookLogsResponse](../../models/operations/list-webhook-logs-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |