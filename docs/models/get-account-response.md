# GetAccountResponse

Successful response to get a single account.


## Example Usage

```typescript
import { GetAccountResponse } from "@reefbarman/up-bank-sdk/models";

let value: GetAccountResponse = {
  data: {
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
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `data`                                                  | [models.AccountResource](../models/account-resource.md) | :heavy_check_mark:                                      | The account returned in this response.<br/>             |