# AccountTypeEnum

Specifies the type of bank account. Currently returned values are
`SAVER`, `TRANSACTIONAL` and `HOME_LOAN`.


## Example Usage

```typescript
import { AccountTypeEnum } from "@reefbarman/up-bank-sdk/models";

let value: AccountTypeEnum = "SAVER";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"SAVER" | "TRANSACTIONAL" | "HOME_LOAN" | Unrecognized<string>
```