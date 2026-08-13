# UpdateTransactionTagsRequest

Request to add or remove tags associated with a transaction.


## Example Usage

```typescript
import { UpdateTransactionTagsRequest } from "@reefbarman/up-bank-sdk/models";

let value: UpdateTransactionTagsRequest = {
  data: [
    {
      type: "<value>",
      id: "<id>",
    },
  ],
};
```

## Fields

| Field                                                                             | Type                                                                              | Required                                                                          | Description                                                                       |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `data`                                                                            | [models.TagInputResourceIdentifier](../models/tag-input-resource-identifier.md)[] | :heavy_check_mark:                                                                | The tags to add to or remove from the transaction.<br/>                           |