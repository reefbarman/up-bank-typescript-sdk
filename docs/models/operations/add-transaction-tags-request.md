# AddTransactionTagsRequest

## Example Usage

```typescript
import { AddTransactionTagsRequest } from "@reefbarman/up-bank-sdk/models/operations";

let value: AddTransactionTagsRequest = {
  transactionId: "6259eac2-feac-417d-893e-84876c575913",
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
| `transactionId`                                                                        | *string*                                                                               | :heavy_check_mark:                                                                     | The unique identifier for the transaction.<br/>                                        | 6259eac2-feac-417d-893e-84876c575913                                                   |
| `body`                                                                                 | [models.UpdateTransactionTagsRequest](../../models/update-transaction-tags-request.md) | :heavy_check_mark:                                                                     | N/A                                                                                    |                                                                                        |