# ErrorObject

Provides information about an error processing a request.


## Example Usage

```typescript
import { ErrorObject } from "@reefbarman/up-bank-sdk/models";

let value: ErrorObject = {
  status: "<value>",
  title: "<value>",
  detail: "<value>",
};
```

## Fields

| Field                                                                                                                                                                            | Type                                                                                                                                                                             | Required                                                                                                                                                                         | Description                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `status`                                                                                                                                                                         | *string*                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                               | The HTTP status code associated with this error. This can also be<br/>obtained from the response headers. The status indicates the broad type<br/>of error according to HTTP semantics.<br/> |
| `title`                                                                                                                                                                          | *string*                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                               | A short description of this error. This should be stable across<br/>multiple occurrences of this type of error and typically expands on the<br/>reason for the status code.<br/> |
| `detail`                                                                                                                                                                         | *string*                                                                                                                                                                         | :heavy_check_mark:                                                                                                                                                               | A detailed description of this error. This should be considered unique<br/>to individual occurrences of an error and subject to change. It is<br/>useful for debugging purposes.<br/> |
| `source`                                                                                                                                                                         | [models.Source](../models/source.md)                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                               | If applicable, location in the request that this error relates to. This<br/>may be a parameter in the query string, or a an attribute in the<br/>request body.<br/>              |