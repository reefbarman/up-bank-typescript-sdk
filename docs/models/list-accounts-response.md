# ListAccountsResponse

Successful response to get all accounts. This returns a paginated list of
accounts, which can be scrolled by following the `prev` and `next` links
if present.


## Example Usage

```typescript
import { ListAccountsResponse } from "@reefbarman/up-bank-sdk/models";

let value: ListAccountsResponse = {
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
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `data`                                                                        | [models.AccountResource](../models/account-resource.md)[]                     | :heavy_check_mark:                                                            | The list of accounts returned in this response.<br/>                          |
| `links`                                                                       | [models.ListAccountsResponseLinks](../models/list-accounts-response-links.md) | :heavy_check_mark:                                                            | N/A                                                                           |