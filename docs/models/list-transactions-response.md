# ListTransactionsResponse

Successful response to get all transactions. This returns a paginated
list of transactions, which can be scrolled by following the `prev` and
`next` links if present.


## Example Usage

```typescript
import { ListTransactionsResponse } from "@reefbarman/up-bank-sdk/models";

let value: ListTransactionsResponse = {
  data: [],
  links: {
    prev: "<value>",
    next: "<value>",
  },
};
```

## Fields

| Field                                                                                 | Type                                                                                  | Required                                                                              | Description                                                                           |
| ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `data`                                                                                | [models.TransactionResource](../models/transaction-resource.md)[]                     | :heavy_check_mark:                                                                    | The list of transactions returned in this response.<br/>                              |
| `links`                                                                               | [models.ListTransactionsResponseLinks](../models/list-transactions-response-links.md) | :heavy_check_mark:                                                                    | N/A                                                                                   |