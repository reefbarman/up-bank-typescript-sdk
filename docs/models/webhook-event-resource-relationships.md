# WebhookEventResourceRelationships

## Example Usage

```typescript
import { WebhookEventResourceRelationships } from "@reefbarman/up-bank-sdk/models";

let value: WebhookEventResourceRelationships = {
  webhook: {
    data: {
      type: "<value>",
      id: "<id>",
    },
  },
};
```

## Fields

| Field                                                                                     | Type                                                                                      | Required                                                                                  | Description                                                                               |
| ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `webhook`                                                                                 | [models.Webhook](../models/webhook.md)                                                    | :heavy_check_mark:                                                                        | N/A                                                                                       |
| `transaction`                                                                             | [models.WebhookEventResourceTransaction](../models/webhook-event-resource-transaction.md) | :heavy_minus_sign:                                                                        | N/A                                                                                       |