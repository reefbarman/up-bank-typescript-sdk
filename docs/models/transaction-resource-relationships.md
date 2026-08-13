# TransactionResourceRelationships

## Example Usage

```typescript
import { TransactionResourceRelationships } from "@reefbarman/up-bank-sdk/models";

let value: TransactionResourceRelationships = {
  account: {
    data: {
      type: "<value>",
      id: "<id>",
    },
  },
  transferAccount: {
    data: {
      type: "<value>",
      id: "<id>",
    },
  },
  category: {
    data: {
      type: "<value>",
      id: "<id>",
    },
  },
  parentCategory: {
    data: null,
  },
  tags: {
    data: [],
  },
  attachment: {
    data: null,
  },
};
```

## Fields

| Field                                                                                                                                                                                                         | Type                                                                                                                                                                                                          | Required                                                                                                                                                                                                      | Description                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `account`                                                                                                                                                                                                     | [models.Account](../models/account.md)                                                                                                                                                                        | :heavy_check_mark:                                                                                                                                                                                            | N/A                                                                                                                                                                                                           |
| `transferAccount`                                                                                                                                                                                             | [models.TransferAccount](../models/transfer-account.md)                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                                                            | If this transaction is a transfer between accounts, this relationship<br/>will contain the account the transaction went to/came from. The<br/>`amount` field can be used to determine the direction of the transfer.<br/> |
| `category`                                                                                                                                                                                                    | [models.Category](../models/category.md)                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                                                            | N/A                                                                                                                                                                                                           |
| `parentCategory`                                                                                                                                                                                              | [models.ParentCategory](../models/parent-category.md)                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                                                            | N/A                                                                                                                                                                                                           |
| `tags`                                                                                                                                                                                                        | [models.Tags](../models/tags.md)                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                            | N/A                                                                                                                                                                                                           |
| `attachment`                                                                                                                                                                                                  | [models.Attachment](../models/attachment.md)                                                                                                                                                                  | :heavy_check_mark:                                                                                                                                                                                            | N/A                                                                                                                                                                                                           |