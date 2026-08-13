# Webhook

## Example Usage

```typescript
import { Webhook } from "@reefbarman/up-bank-sdk/models";

let value: Webhook = {
  data: {
    type: "<value>",
    id: "<id>",
  },
};
```

## Fields

| Field                                             | Type                                              | Required                                          | Description                                       |
| ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- | ------------------------------------------------- |
| `data`                                            | [models.WebhookData](../models/webhook-data.md)   | :heavy_check_mark:                                | N/A                                               |
| `links`                                           | [models.WebhookLinks](../models/webhook-links.md) | :heavy_minus_sign:                                | N/A                                               |