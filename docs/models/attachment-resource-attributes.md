# AttachmentResourceAttributes

## Example Usage

```typescript
import { AttachmentResourceAttributes } from "@reefbarman/up-bank-sdk/models";

let value: AttachmentResourceAttributes = {
  createdAt: new Date("2024-05-20T08:42:00.147Z"),
  fileURL: "https://paltry-chiffonier.net",
  fileURLExpiresAt: new Date("2026-07-08T10:24:47.804Z"),
  fileExtension: "<value>",
  fileContentType: "<value>",
};
```

## Fields

| Field                                                                                         | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `createdAt`                                                                                   | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | The date-time when the file was created.<br/>                                                 |
| `fileURL`                                                                                     | *string*                                                                                      | :heavy_check_mark:                                                                            | A temporary link to download the file.<br/>                                                   |
| `fileURLExpiresAt`                                                                            | [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) | :heavy_check_mark:                                                                            | The date-time at which the `fileURL` link expires.<br/>                                       |
| `fileExtension`                                                                               | *string*                                                                                      | :heavy_check_mark:                                                                            | File extension for the uploaded attachment.<br/>                                              |
| `fileContentType`                                                                             | *string*                                                                                      | :heavy_check_mark:                                                                            | Content type for the uploaded attachment.<br/>                                                |