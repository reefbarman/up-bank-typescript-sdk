# UpdateTransactionCategoryRequestData

The category to set on the transaction. Set this entire key to `null`
de-categorize a transaction.


## Example Usage

```typescript
import { UpdateTransactionCategoryRequestData } from "@reefbarman/up-bank-sdk/models";

let value: UpdateTransactionCategoryRequestData = {
  type: "<value>",
  id: "<id>",
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `type`                                                                             | *string*                                                                           | :heavy_check_mark:                                                                 | The type of this resource: `categories`                                            |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | The unique identifier of the category, as returned by the `/categories`<br/>endpoint.<br/> |