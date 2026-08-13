# WebhookEventResource

Provides the event data used in asynchronous webhook event callbacks to
subscribed endpoints. Webhooks events have defined `eventType`s and may
optionally relate to other resources within the Up API.


## Example Usage

```typescript
import { WebhookEventResource } from "@reefbarman/up-bank-sdk/models";

let value: WebhookEventResource = {
  type: "<value>",
  id: "<id>",
  attributes: {
    eventType: "TRANSACTION_DELETED",
    createdAt: new Date("2026-10-30T08:05:54.760Z"),
  },
  relationships: {
    webhook: {
      data: {
        type: "<value>",
        id: "<id>",
      },
    },
  },
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `type`                                                                                        | *string*                                                                                      | :heavy_check_mark:                                                                            | The type of this resource: `webhook-events`                                                   |
| `id`                                                                                          | *string*                                                                                      | :heavy_check_mark:                                                                            | The unique identifier for this event. This will remain constant across<br/>delivery retries.<br/> |
| `attributes`                                                                                  | [models.WebhookEventResourceAttributes](../models/webhook-event-resource-attributes.md)       | :heavy_check_mark:                                                                            | N/A                                                                                           |
| `relationships`                                                                               | [models.WebhookEventResourceRelationships](../models/webhook-event-resource-relationships.md) | :heavy_check_mark:                                                                            | N/A                                                                                           |