# UpdateTransactionCategoryRequest

Request to update the category associated with a transaction.


## Example Usage

```typescript
import { UpdateTransactionCategoryRequest } from "@reefbarman/up-bank-sdk/models";

let value: UpdateTransactionCategoryRequest = {
  data: {
    type: "<value>",
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                                | Type                                                                                                 | Required                                                                                             | Description                                                                                          |
| ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `data`                                                                                               | [models.UpdateTransactionCategoryRequestData](../models/update-transaction-category-request-data.md) | :heavy_check_mark:                                                                                   | The category to set on the transaction. Set this entire key to `null`<br/>de-categorize a transaction.<br/> |