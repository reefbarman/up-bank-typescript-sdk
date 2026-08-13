# AttachmentResource

## Example Usage

```typescript
import { AttachmentResource } from "@reefbarman/up-bank-sdk/models";

let value: AttachmentResource = {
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
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `type`                                                                                   | *string*                                                                                 | :heavy_check_mark:                                                                       | The type of this resource: `attachments`                                                 |
| `id`                                                                                     | *string*                                                                                 | :heavy_check_mark:                                                                       | The unique identifier for this attachment.<br/>                                          |
| `attributes`                                                                             | [models.AttachmentResourceAttributes](../models/attachment-resource-attributes.md)       | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `relationships`                                                                          | [models.AttachmentResourceRelationships](../models/attachment-resource-relationships.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |
| `links`                                                                                  | [models.AttachmentResourceLinks](../models/attachment-resource-links.md)                 | :heavy_minus_sign:                                                                       | N/A                                                                                      |