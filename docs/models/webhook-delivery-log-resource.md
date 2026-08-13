# WebhookDeliveryLogResource

Provides historical webhook event delivery information for analysis and
debugging purposes.


## Example Usage

```typescript
import { WebhookDeliveryLogResource } from "@reefbarman/up-bank-sdk/models";

let value: WebhookDeliveryLogResource = {
  type: "<value>",
  id: "<id>",
  attributes: {
    request: {
      body: "<value>",
    },
    response: {
      statusCode: 191320,
      body: "<value>",
    },
    deliveryStatus: "BAD_RESPONSE_CODE",
    createdAt: new Date("2024-08-16T03:09:57.479Z"),
  },
  relationships: {
    webhookEvent: {
      data: {
        type: "<value>",
        id: "<id>",
      },
    },
  },
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | The type of this resource: `webhook-delivery-logs`                                                         |
| `id`                                                                                                       | *string*                                                                                                   | :heavy_check_mark:                                                                                         | The unique identifier for this log entry.<br/>                                                             |
| `attributes`                                                                                               | [models.WebhookDeliveryLogResourceAttributes](../models/webhook-delivery-log-resource-attributes.md)       | :heavy_check_mark:                                                                                         | N/A                                                                                                        |
| `relationships`                                                                                            | [models.WebhookDeliveryLogResourceRelationships](../models/webhook-delivery-log-resource-relationships.md) | :heavy_check_mark:                                                                                         | N/A                                                                                                        |