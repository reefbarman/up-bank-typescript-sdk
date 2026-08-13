# ListTagsResponseLinks

## Example Usage

```typescript
import { ListTagsResponseLinks } from "@reefbarman/up-bank-sdk/models";

let value: ListTagsResponseLinks = {
  prev: "<value>",
  next: "<value>",
};
```

## Fields

| Field                                                                                             | Type                                                                                              | Required                                                                                          | Description                                                                                       |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `prev`                                                                                            | *string*                                                                                          | :heavy_check_mark:                                                                                | The link to the previous page in the results. If this value is `null`<br/>there is no previous page.<br/> |
| `next`                                                                                            | *string*                                                                                          | :heavy_check_mark:                                                                                | The link to the next page in the results. If this value is `null`<br/>there is no next page.<br/> |