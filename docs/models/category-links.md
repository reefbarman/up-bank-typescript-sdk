# CategoryLinks

## Example Usage

```typescript
import { CategoryLinks } from "@reefbarman/up-bank-sdk/models";

let value: CategoryLinks = {
  self: "<value>",
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `self`                                                                                                           | *string*                                                                                                         | :heavy_check_mark:                                                                                               | The link to retrieve or modify linkage between this resources and the<br/>related resource(s) in this relationship.<br/> |
| `related`                                                                                                        | *string*                                                                                                         | :heavy_minus_sign:                                                                                               | The link to retrieve the related resource(s) in this relationship.<br/>                                          |