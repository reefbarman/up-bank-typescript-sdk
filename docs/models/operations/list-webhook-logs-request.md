# ListWebhookLogsRequest

## Example Usage

```typescript
import { ListWebhookLogsRequest } from "@reefbarman/up-bank-sdk/models/operations";

let value: ListWebhookLogsRequest = {
  webhookId: "e579c0fe-62e7-47de-b436-4b1dfe110b35",
  pageSize: 30,
};
```

## Fields

| Field                                          | Type                                           | Required                                       | Description                                    | Example                                        |
| ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- | ---------------------------------------------- |
| `webhookId`                                    | *string*                                       | :heavy_check_mark:                             | The unique identifier for the webhook.<br/>    | e579c0fe-62e7-47de-b436-4b1dfe110b35           |
| `pageSize`                                     | *number*                                       | :heavy_minus_sign:                             | The number of records to return in each page.<br/> | 30                                             |