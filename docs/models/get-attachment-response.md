# GetAttachmentResponse

Successful response to get a single attachment.


## Example Usage

```typescript
import { GetAttachmentResponse } from "@reefbarman/up-bank-sdk/models";

let value: GetAttachmentResponse = {
  data: {
    type: "<value>",
    id: "<id>",
    attributes: {
      createdAt: null,
      fileURL: null,
      fileURLExpiresAt: new Date("2024-04-22T03:52:43.700Z"),
      fileExtension: "<value>",
      fileContentType: null,
    },
    relationships: {
      transaction: {
        data: {
          type: "<value>",
          id: "<id>",
        },
      },
    },
  },
};
```

## Fields

| Field                                                         | Type                                                          | Required                                                      | Description                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------- |
| `data`                                                        | [models.AttachmentResource](../models/attachment-resource.md) | :heavy_check_mark:                                            | The attachment returned in this response.<br/>                |