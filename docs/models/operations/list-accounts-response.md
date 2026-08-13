# ListAccountsResponse

## Example Usage

```typescript
import { ListAccountsResponse } from "@reefbarman/up-bank-sdk/models/operations";

let value: ListAccountsResponse = {
  result: {
    data: [
      {
        type: "<value>",
        id: "<id>",
        attributes: {
          displayName: "Alexane.Thompson",
          accountType: "TRANSACTIONAL",
          ownershipType: "INDIVIDUAL",
          balance: {
            currencyCode: "SGD",
            value: "<value>",
            valueInBaseUnits: 611440,
          },
          createdAt: new Date("2024-02-07T23:54:15.088Z"),
        },
        relationships: {
          transactions: {},
        },
      },
    ],
    links: {
      prev: "<value>",
      next: "<value>",
    },
  },
};
```

## Fields

| Field                                                                 | Type                                                                  | Required                                                              | Description                                                           |
| --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `result`                                                              | [models.ListAccountsResponse](../../models/list-accounts-response.md) | :heavy_check_mark:                                                    | N/A                                                                   |