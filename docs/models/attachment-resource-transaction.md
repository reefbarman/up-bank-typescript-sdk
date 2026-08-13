# AttachmentResourceTransaction

## Example Usage

```typescript
import { AttachmentResourceTransaction } from "@reefbarman/up-bank-sdk/models";

let value: AttachmentResourceTransaction = {
  data: {
    type: "<value>",
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `data`                                                                                          | [models.AttachmentResourceData](../models/attachment-resource-data.md)                          | :heavy_check_mark:                                                                              | N/A                                                                                             |
| `links`                                                                                         | [models.AttachmentResourceTransactionLinks](../models/attachment-resource-transaction-links.md) | :heavy_minus_sign:                                                                              | N/A                                                                                             |