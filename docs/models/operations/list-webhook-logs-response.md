# ListWebhookLogsResponse

## Example Usage

```typescript
import { ListWebhookLogsResponse } from "@reefbarman/up-bank-sdk/models/operations";

let value: ListWebhookLogsResponse = {
  result: {
    data: [
      {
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
      },
    ],
    links: {
      prev: null,
      next: "<value>",
    },
  },
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `result`                                                                                      | [models.ListWebhookDeliveryLogsResponse](../../models/list-webhook-delivery-logs-response.md) | :heavy_check_mark:                                                                            | N/A                                                                                           |