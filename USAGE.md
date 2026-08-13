<!-- Start SDK Example Usage [usage] -->
```typescript
import { UpBank } from "@reefbarman/up-bank-sdk";

const upBank = new UpBank({
  bearerAuth: process.env["UP_BANK_BEARER_AUTH"] ?? "",
});

async function run() {
  const result = await upBank.accounts.list({
    pageSize: 30,
    filterAccountType: "SAVER",
    filterOwnershipType: "INDIVIDUAL",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();

```
<!-- End SDK Example Usage [usage] -->