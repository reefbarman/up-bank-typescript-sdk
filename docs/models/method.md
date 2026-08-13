# Method

The type of card purchase.


## Example Usage

```typescript
import { Method } from "@reefbarman/up-bank-sdk/models";

let value: Method = "CARD_PIN";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"BAR_CODE" | "OCR" | "CARD_PIN" | "CARD_DETAILS" | "CARD_ON_FILE" | "ECOMMERCE" | "MAGNETIC_STRIPE" | "CONTACTLESS" | Unrecognized<string>
```