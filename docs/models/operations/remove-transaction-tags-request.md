# RemoveTransactionTagsRequest

## Example Usage

```typescript
import { RemoveTransactionTagsRequest } from "@reefbarman/up-bank-sdk/models/operations";

let value: RemoveTransactionTagsRequest = {
  transactionId: "86aacb90-a718-43f2-bb06-c1e32542ab26",
  body: {
    data: [
      {
        type: "<value>",
        id: "<id>",
      },
    ],
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            | Example                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `transactionId`                                                                        | *string*                                                                               | :heavy_check_mark:                                                                     | The unique identifier for the transaction.<br/>                                        | 86aacb90-a718-43f2-bb06-c1e32542ab26                                                   |
| `body`                                                                                 | [models.UpdateTransactionTagsRequest](../../models/update-transaction-tags-request.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |                                                                                        |