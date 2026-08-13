# Source

If applicable, location in the request that this error relates to. This
may be a parameter in the query string, or a an attribute in the
request body.


## Example Usage

```typescript
import { Source } from "@reefbarman/up-bank-sdk/models";

let value: Source = {};
```

## Fields

| Field                                                                                                 | Type                                                                                                  | Required                                                                                              | Description                                                                                           |
| ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `parameter`                                                                                           | *string*                                                                                              | :heavy_minus_sign:                                                                                    | If this error relates to a query parameter, the name of the<br/>parameter.<br/>                       |
| `pointer`                                                                                             | *string*                                                                                              | :heavy_minus_sign:                                                                                    | If this error relates to an attribute in the request body, a<br/>rfc-6901 JSON pointer to the attribute.<br/> |