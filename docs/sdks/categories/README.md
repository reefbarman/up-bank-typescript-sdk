# Categories

## Overview

### Available Operations

* [list](#list) - List categories
* [getById](#getbyid) - Retrieve category

## list

Retrieve a list of all categories and their ancestry. The returned list
is not paginated.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="listCategories" method="get" path="/categories" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.categories.list({
    filterParent: "good-life",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { categoriesList } from "@reefbarman/up-bank-sdk/funcs/categories-list.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await categoriesList(upBank, {
    filterParent: "good-life",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("categoriesList failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.ListCategoriesRequest](../../models/operations/list-categories-request.md)                                                                                         | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.ListCategoriesResponse](../../models/list-categories-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |

## getById

Retrieve a specific category by providing its unique identifier.


### Example Usage

<!-- UsageSnippet language="typescript" operationID="getCategory" method="get" path="/categories/{id}" -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.categories.getById({
    id: "restaurants-and-cafes",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UpBankCore } from "@reefbarman/up-bank-sdk/core.js";
import { categoriesGetById } from "@reefbarman/up-bank-sdk/funcs/categories-get-by-id.js";

// Use `UpBankCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const upBank = new UpBankCore({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const res = await categoriesGetById(upBank, {
    id: "restaurants-and-cafes",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("categoriesGetById failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [operations.GetCategoryRequest](../../models/operations/get-category-request.md)                                                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[models.GetCategoryResponse](../../models/get-category-response.md)\>**

### Errors

| Error Type                | Status Code               | Content Type              |
| ------------------------- | ------------------------- | ------------------------- |
| errors.ErrorResponse      | default                   | application/json          |
| errors.UpBankDefaultError | 4XX, 5XX                  | \*/\*                     |