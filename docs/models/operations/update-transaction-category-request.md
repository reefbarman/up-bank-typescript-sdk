# UpdateTransactionCategoryRequest

## Example Usage

```typescript
import { UpdateTransactionCategoryRequest } from "@reefbarman/up-bank-sdk/models/operations";

let value: UpdateTransactionCategoryRequest = {
  transactionId: "88b4ed70-7f15-4b46-a676-46aafad4c183",
  body: {
    data: {
      type: "<value>",
      id: "<id>",
    },
  },
};
```

## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    | Example                                                                                        |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `transactionId`                                                                                | *string*                                                                                       | :heavy_check_mark:                                                                             | The unique identifier for the transaction.<br/>                                                | 88b4ed70-7f15-4b46-a676-46aafad4c183                                                           |
| `body`                                                                                         | [models.UpdateTransactionCategoryRequest](../../models/update-transaction-category-request.md) | :heavy_check_mark:                                                                             | N/A                                                                                            |                                                                                                |