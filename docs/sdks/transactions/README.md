# Transactions

## Overview

### Available Operations

* [updateCategory](#updatecategory) - Categorize transaction
* [addTags](#addtags) - Add tags to transaction
* [removeTags](#removetags) - Remove tags from transaction
* [list](#list) - List transactions
* [getById](#getbyid) - Retrieve transaction
* [listByAccount](#listbyaccount) - List transactions by account

## updateCategory

Updates the category associated with a transaction. Only transactions
for which `isCategorizable` is set to true support this operation. The
`id` is taken from the list exposed on `/categories` and cannot be one of
the top-level (parent) categories. To de-categorize a transaction, set
the entire `data` key to `null`. An HTTP `204` is returned on success.
The associated category, along with its request URL is also exposed via
the `category` relationship on the transaction resource returned from
`/transactions/{id}`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="updateTransactionCategory" method="patch" path="/transactions/{transactionId}/relationships/category" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  await upBank.transactions.updateCategory({
    transactionId: "88b4ed70-7f15-4b46-a676-46aafad4c183",
    body: {
      data: {
        type: "<value>",
        id: "<id>",
      },
    },
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { transactionsUpdateCategory } from "@reefbarman/up-bank-sdk/funcs/transactions-update-category.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await transactionsUpdateCategory(upBank, {
    transactionId: "88b4ed70-7f15-4b46-a676-46aafad4c183",
    body: {
      data: {
        type: "<value>",
        id: "<id>",
      },
    },
  });
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("transactionsUpdateCategory failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.UpdateTransactionCategoryRequest](../../models/operations/update-transaction-category-request.md)                                                                  | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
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

## addTags

Associates one or more tags with a specific transaction. No more than 6
tags may be present on any single transaction. Duplicate tags are
silently ignored. An HTTP `204` is returned on success. The associated
tags, along with this request URL, are also exposed via the `tags`
relationship on the transaction resource returned from
`/transactions/{id}`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="addTransactionTags" method="post" path="/transactions/{transactionId}/relationships/tags" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  await upBank.transactions.addTags({
    transactionId: "6259eac2-feac-417d-893e-84876c575913",
    body: {
      data: [],
    },
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { transactionsAddTags } from "@reefbarman/up-bank-sdk/funcs/transactions-add-tags.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await transactionsAddTags(upBank, {
    transactionId: "6259eac2-feac-417d-893e-84876c575913",
    body: {
      data: [],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("transactionsAddTags failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.AddTransactionTagsRequest](../../models/operations/add-transaction-tags-request.md)                                                                                | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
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

## removeTags

Disassociates one or more tags from a specific transaction. Tags that are
not associated are silently ignored. An HTTP `204` is returned on
success. The associated tags, along with this request URL, are also
exposed via the `tags` relationship on the transaction resource returned
from `/transactions/{id}`.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="removeTransactionTags" method="delete" path="/transactions/{transactionId}/relationships/tags" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  await upBank.transactions.removeTags({
    transactionId: "86aacb90-a718-43f2-bb06-c1e32542ab26",
    body: {
      data: [
        {
          type: "<value>",
          id: "<id>",
        },
      ],
    },
  });


}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { transactionsRemoveTags } from "@reefbarman/up-bank-sdk/funcs/transactions-remove-tags.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await transactionsRemoveTags(upBank, {
    transactionId: "86aacb90-a718-43f2-bb06-c1e32542ab26",
    body: {
      data: [
        {
          type: "<value>",
          id: "<id>",
        },
      ],
    },
  });
  if (res.ok) {
    const { value: result } = res;
    
  } else {
    console.log("transactionsRemoveTags failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.RemoveTransactionTagsRequest](../../models/operations/remove-transaction-tags-request.md)                                                                          | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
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

## list

Retrieve a list of all transactions across all accounts for the currently
authenticated user. The returned list is [paginated](#pagination) and can
be scrolled by following the `next` and `prev` links where present. To
narrow the results to a specific date range pass one or both of
`filter[since]` and `filter[until]` in the query string. These filter
parameters **should not** be used for pagination. Results are ordered
newest first to oldest last.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listTransactions" method="get" path="/transactions" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.transactions.list({
    pageSize: 30,
    filterStatus: "HELD",
    filterSince: new Date("2020-01-01T01:02:03+10:00"),
    filterUntil: new Date("2020-02-01T01:02:03+10:00"),
    filterCategory: "good-life",
    filterTag: "Holiday",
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
import { transactionsList } from "@reefbarman/up-bank-sdk/funcs/transactions-list.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await transactionsList(upBank, {
    pageSize: 30,
    filterStatus: "HELD",
    filterSince: new Date("2020-01-01T01:02:03+10:00"),
    filterUntil: new Date("2020-02-01T01:02:03+10:00"),
    filterCategory: "good-life",
    filterTag: "Holiday",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("transactionsList failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListTransactionsRequest](../../models/operations/list-transactions-request.md)                                                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ListTransactionsResponse](../../models/operations/list-transactions-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## getById

Retrieve a specific transaction by providing its unique identifier.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getTransaction" method="get" path="/transactions/{id}" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.transactions.getById({
    id: "57a749fd-4fc9-40da-a8d9-ec9cf1d8c9ff",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { transactionsGetById } from "@reefbarman/up-bank-sdk/funcs/transactions-get-by-id.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await transactionsGetById(upBank, {
    id: "57a749fd-4fc9-40da-a8d9-ec9cf1d8c9ff",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("transactionsGetById failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetTransactionRequest](../../models/operations/get-transaction-request.md)                                                                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetTransactionResponse](../../models/get-transaction-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## listByAccount

Retrieve a list of all transactions for a specific account. The returned
list is [paginated](#pagination) and can be scrolled by following the
`next` and `prev` links where present. To narrow the results to a
specific date range pass one or both of `filter[since]` and
`filter[until]` in the query string. These filter parameters
**should not** be used for pagination. Results are ordered newest first
to oldest last.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listAccountTransactions" method="get" path="/accounts/{accountId}/transactions" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.transactions.listByAccount({
    accountId: "689a08de-fa65-4f2d-8b58-e49b17117dc7",
    pageSize: 30,
    filterStatus: "HELD",
    filterSince: new Date("2020-01-01T01:02:03+10:00"),
    filterUntil: new Date("2020-02-01T01:02:03+10:00"),
    filterCategory: "good-life",
    filterTag: "Holiday",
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
import { transactionsListByAccount } from "@reefbarman/up-bank-sdk/funcs/transactions-list-by-account.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await transactionsListByAccount(upBank, {
    accountId: "689a08de-fa65-4f2d-8b58-e49b17117dc7",
    pageSize: 30,
    filterStatus: "HELD",
    filterSince: new Date("2020-01-01T01:02:03+10:00"),
    filterUntil: new Date("2020-02-01T01:02:03+10:00"),
    filterCategory: "good-life",
    filterTag: "Holiday",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("transactionsListByAccount failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListAccountTransactionsRequest](../../models/operations/list-account-transactions-request.md)                                                                      | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.ListAccountTransactionsResponse](../../models/operations/list-account-transactions-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |