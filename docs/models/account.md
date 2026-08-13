# Account

## Example Usage

```typescript
import { Account } from "@reefbarman/up-bank-sdk/models";

let value: Account = {
  data: {
    type: "<value>",
    id: "<id>",
  },
};
```

## Fields

| Field                                             | Type                                              | Required                                          | Description                                       |
| ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| `data`                                            | [models.AccountData](../models/account-data.md)   | :heavy_check_mark:                                | N/A                                               |
| `links`                                           | [models.AccountLinks](../models/account-links.md) | :heavy_minus_sign:                                | N/A                                               |