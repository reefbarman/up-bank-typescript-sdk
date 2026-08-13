# ListWebhookDeliveryLogsResponse

Successful response to get all delivery logs for a webhook. This returns
a paginated list of delivery logs, which can be scrolled by following the
`next` and `prev` links if present.


## Example Usage

```typescript
import { ListWebhookDeliveryLogsResponse } from "@reefbarman/up-bank-sdk/models";

let value: ListWebhookDeliveryLogsResponse = {
  data: [],
  links: {
    prev: null,
    next: "<value>",
  },
};
```

## Fields

| Field                                                                                                 | Type                                                                                                  | Required                                                                                              | Description                                                                                           |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `data`                                                                                                | [models.WebhookDeliveryLogResource](../models/webhook-delivery-log-resource.md)[]                     | :heavy_check_mark:                                                                                    | The list of delivery logs returned in this response.<br/>                                             |
| `links`                                                                                               | [models.ListWebhookDeliveryLogsResponseLinks](../models/list-webhook-delivery-logs-response-links.md) | :heavy_check_mark:                                                                                    | N/A                                                                                                   |