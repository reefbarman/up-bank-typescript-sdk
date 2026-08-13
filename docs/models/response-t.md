# ResponseT

Information about the response that was received from the webhook URL.


## Example Usage

```typescript
import { ResponseT } from "@reefbarman/up-bank-sdk/models";

let value: ResponseT = {
  statusCode: 398693,
  body: "<value>",
};
```

## Fields

| Field                                                | Type                                                 | Required                                             | Description                                          |
| ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- | ---------------------------------------------------- |
| `statusCode`                                         | *number*                                             | :heavy_check_mark:                                   | The HTTP status code received in the response.<br/>  |
| `body`                                               | *string*                                             | :heavy_check_mark:                                   | The payload that was received in the response body.<br/> |