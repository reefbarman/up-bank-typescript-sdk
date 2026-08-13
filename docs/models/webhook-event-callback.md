# WebhookEventCallback

Asynchronous callback request used for webhook event delivery.


## Example Usage

```typescript
import { WebhookEventCallback } from "@reefbarman/up-bank-sdk/models";

let value: WebhookEventCallback = {
  data: {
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
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `data`                                                             | [models.WebhookEventResource](../models/webhook-event-resource.md) | :heavy_check_mark:                                                 | The webhook event data sent to the subscribed webhook.<br/>        |