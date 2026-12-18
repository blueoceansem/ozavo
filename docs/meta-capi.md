# Meta Conversions API — Ozavo

Configure `META_CAPI_ACCESS_TOKEN` in the Lovable project's server Secrets. Never add its value to source files or a `VITE_` variable.

The form generates one UUID per submission. After the existing lead storage succeeds, the server sends `Lead` to Pixel 2088726691828406; the browser Pixel receives the same ID as `eventID`. The existing GTM `lead_ozavo` event also includes `event_id`. Keep the existing browser Pixel; do not add a second browser Lead tag in GTM.

The server hashes normalized email and Brazilian phone with SHA-256. IP and user agent come from request headers, and `_fbp` / `_fbc` come from request cookies when present. The CRM/webhook payload and page design are unchanged.

Without a token, only the existing browser tracking operates. Meta requests time out after four seconds and failures do not reject an already saved lead. Delivery is best effort: there is no durable retry queue.

## Validation before activation

1. Add the token to Lovable Secrets and publish the synced project.
2. Optionally set `META_CAPI_TEST_EVENT_CODE` to the code in Events Manager's Test Events tab.
3. Send an authorized test through the form. This also creates a normal lead in the existing CRM/webhook.
4. Confirm browser and server `Lead` events have the same ID and are deduplicated. Confirm email/phone matching and available browser signals.
5. Remove `META_CAPI_TEST_EVENT_CODE` and publish again for production delivery.

Automated tests mock Meta and never submit leads to the CRM or Meta.
