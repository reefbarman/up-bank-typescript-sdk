# ListAccountTransactionsResponse

## Example Usage

```typescript
import { ListAccountTransactionsResponse } from "@reefbarman/up-bank-sdk/models/operations";

let value: ListAccountTransactionsResponse = {
  result: {
    data: [],
    links: {
      prev: "<value>",
      next: "<value>",
    },
  },
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `result`                                                                      | [models.ListTransactionsResponse](../../models/list-transactions-response.md) | :heavy_check_mark:                                                            | N/A                                                                           |