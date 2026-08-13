# WebhookEvent

## Example Usage

```typescript
import { WebhookEvent } from "@reefbarman/up-bank-sdk/models";

let value: WebhookEvent = {
  data: {
    type: "<value>",
    id: "<id>",
  },
};
```

## Fields

| Field                                                                                    | Type                                                                                     | Required                                                                                 | Description                                                                              |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `data`                                                                                   | [models.WebhookDeliveryLogResourceData](../models/webhook-delivery-log-resource-data.md) | :heavy_check_mark:                                                                       | N/A                                                                                      |