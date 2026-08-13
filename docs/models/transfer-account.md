# TransferAccount

If this transaction is a transfer between accounts, this relationship
will contain the account the transaction went to/came from. The
`amount` field can be used to determine the direction of the transfer.


## Example Usage

```typescript
import { TransferAccount } from "@reefbarman/up-bank-sdk/models";

let value: TransferAccount = {
  data: {
    type: "<value>",
    id: "<id>",
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `data`                                                             | [models.TransferAccountData](../models/transfer-account-data.md)   | :heavy_check_mark:                                                 | N/A                                                                |
| `links`                                                            | [models.TransferAccountLinks](../models/transfer-account-links.md) | :heavy_minus_sign:                                                 | N/A                                                                |