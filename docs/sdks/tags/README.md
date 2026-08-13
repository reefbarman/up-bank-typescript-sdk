# Tags

## Overview

### Available Operations

* [list](#list) - List tags

## list

Retrieve a list of all tags currently in use. The returned list is
[paginated](#pagination) and can be scrolled by following the `next`
and `prev` links where present. Results are ordered lexicographically.
The `transactions` relationship for each tag exposes a link
to get the transactions with the given tag.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listTags" method="get" path="/tags" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.tags.list({
    pageSize: 50,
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
import { tagsList } from "@reefbarman/up-bank-sdk/funcs/tags-list.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await tagsList(upBank, {
    pageSize: 50,
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("tagsList failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListTagsRequest](../../models/operations/list-tags-request.md)                                                                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ListTagsResponse](../../models/operations/list-tags-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |