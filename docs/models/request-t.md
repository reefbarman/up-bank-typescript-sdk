# RequestT

Information about the request that was sent to the webhook URL.


## Example Usage

```typescript
import { RequestT } from "@reefbarman/up-bank-sdk/models";

let value: RequestT = {
  body: "<value>",
};
```

## Fields

| Field                                           | Type                                            | Required                                        | Description                                     |
| ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- | ----------------------------------------------- |
| `body`                                          | *string*                                        | :heavy_check_mark:                              | The payload that was sent in the request body.<br/> |