# GetWebhookResponse

Successful response to get a single webhook.


## Example Usage

```typescript
import { GetWebhookResponse } from "@reefbarman/up-bank-sdk/models";

let value: GetWebhookResponse = {
  data: {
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
  },
};
```

## Fields

| Field                                                   | Type                                                    | Required                                                | Description                                             |
| ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| `data`                                                  | [models.WebhookResource](../models/webhook-resource.md) | :heavy_check_mark:                                      | The webhook returned in this response.<br/>             |