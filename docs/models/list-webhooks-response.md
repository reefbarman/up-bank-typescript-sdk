# ListWebhooksResponse

Successful response to get all webhooks. This returns a paginated list of
webhooks, which can be scrolled by following the `prev` and `next` links
if present.


## Example Usage

```typescript
import { ListWebhooksResponse } from "@reefbarman/up-bank-sdk/models";

let value: ListWebhooksResponse = {
  data: [],
  links: {
    prev: "<value>",
    next: "<value>",
  },
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `data`                                                                        | [models.WebhookResource](../models/webhook-resource.md)[]                     | :heavy_check_mark:                                                            | The list of webhooks returned in this response.<br/>                          |
| `links`                                                                       | [models.ListWebhooksResponseLinks](../models/list-webhooks-response-links.md) | :heavy_check_mark:                                                            | N/A                                                                           |