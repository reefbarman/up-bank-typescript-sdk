# TransactionStatusEnum

Specifies which stage of processing a transaction is currently at.
Currently returned values are `HELD` and `SETTLED`. When a transaction is
held, its account’s `availableBalance` is affected. When a transaction is
settled, its account’s `currentBalance` is affected.


## Example Usage

```typescript
import { TransactionStatusEnum } from "@reefbarman/up-bank-sdk/models";

let value: TransactionStatusEnum = "HELD";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"HELD" | "SETTLED" | Unrecognized<string>
```