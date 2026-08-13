# WebhookResource

Provides information about a webhook.


## Example Usage

```typescript
import { WebhookResource } from "@reefbarman/up-bank-sdk/models";

let value: WebhookResource = {
  type: "<value>",
  id: "<id>",
  attributes: {
    url: "https://other-nougat.biz/",
    description: "vice along shoulder adumbrate till onto wearily stitcher",
    createdAt: new Date("2026-11-26T07:56:16.704Z"),
  },
  relationships: {
    logs: {},
  },
};
```

## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `type`                                                                             | *string*                                                                           | :heavy_check_mark:                                                                 | The type of this resource: `webhooks`                                              |
| `id`                                                                               | *string*                                                                           | :heavy_check_mark:                                                                 | The unique identifier for this webhook.<br/>                                       |
| `attributes`                                                                       | [models.WebhookResourceAttributes](../models/webhook-resource-attributes.md)       | :heavy_check_mark:                                                                 | N/A                                                                                |
| `relationships`                                                                    | [models.WebhookResourceRelationships](../models/webhook-resource-relationships.md) | :heavy_check_mark:                                                                 | N/A                                                                                |
| `links`                                                                            | [models.WebhookResourceLinks](../models/webhook-resource-links.md)                 | :heavy_minus_sign:                                                                 | N/A                                                                                |