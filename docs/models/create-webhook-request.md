# CreateWebhookRequest

Request to create a new webhook. This currently only requires a `url`
attribute.


## Example Usage

```typescript
import { CreateWebhookRequest } from "@reefbarman/up-bank-sdk/models";

let value: CreateWebhookRequest = {
  data: {
    attributes: {
      url: "https://passionate-season.net",
    },
  },
};
```

## Fields

| Field                                                              | Type                                                               | Required                                                           | Description                                                        |
| ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ | ------------------------------------------------------------------ |
| `data`                                                             | [models.WebhookInputResource](../models/webhook-input-resource.md) | :heavy_check_mark:                                                 | The webhook resource to create.<br/>                               |