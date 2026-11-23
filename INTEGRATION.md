# Mind+ Switzerland - purchase instructions

- DE landing: index.html; direct popup preview: confirmation.html.
- FR landing: index-fr.html; direct popup preview: confirmation-fr.html.
- The landing CTA opens a native dialog over the existing landing. Language is supplied by the page; there is no selector in the dialog.
- The SMS button opens the device SMS editor addressed to 911, with MIND prefilled. The visitor must send it. Apple devices use their supported body separator.
- Offer retained: CHF 9.90 once, 30 days of access, no subscription. No START ABO or STOP instructions.
- Price in the popup is 14px, regular weight. Motion respects prefers-reduced-motion.
- The dialog is an instruction step. It does not activate access, charge a customer, send SMS, or implement the provider's SMS opt-in backend.

## Provider integration

The former landing CTA was https://mindp.co/KdQE. It has been replaced locally by the instruction step, then sms:911 with keyword MIND, following the supplied email. This does not update that remote short link. Confirm that MIND is provisioned for 911 before publication.

The supplied PSMS Flow Switzerland PDF requires the provider's additional free SMS opt-in request and user confirmation for click2SMS. Keep that provider-side process; the popup does not replace it. Welcome, billing and content delivery remain provider-side. Use the approved provider flow when integrating these static pages.
