# Contact and brief flow

Status: implemented (v4.1: phone and e-mail published; form still client-side)
Owner: Lead
Related: [privacy](../../src/app/[locale]/privacy/page.tsx) | [decision 0006](../decisions/0006-telegram-handoff-form.md) | [landing page](landing-page.md)

## Problem

The studio works directly with clients through phone, e-mail, Telegram and a brief form. The form must work without a backend, storing personal data or adding a CRM; the phone and e-mail are published so people can choose their channel.

## Behaviour

1. The contact section shows phone (`tel:+375298507980`), e-mail (`mailto:kuzminkdk@gmail.com`), Telegram, GitHub, location, working hours, response time, availability and the live Minsk time. The footer repeats phone, e-mail, Telegram, GitHub and location; JSON-LD publishes the phone and e-mail as `ProfessionalService` contact data.
2. The brief form collects name, contact, service, budget, task description and consent.
3. Validation is client-side: name and contact are required, consent is required. Errors are announced in place and via `role="alert"`/`aria-invalid`.
4. On submit the form: opens the studio's Telegram chat in a new tab, builds a structured Russian/English/Belarusian message from the form values, copies it to the clipboard, and shows a success state explaining to paste it.
5. If clipboard access fails, the success state says so and links directly to Telegram.
6. No data is sent to a server, stored in a cookie/localStorage or shared with third parties.
7. The consent text links to the privacy page; the privacy page explains that data is only handled in the resulting Telegram conversation.
8. Pop-up blocking is handled gracefully: opening Telegram happens synchronously inside the submit gesture; failure shows an error and keeps the form. Fallback copy in the success/error states points to e-mail, phone and Telegram.
9. The privacy policy covers form data as well as correspondence by phone, e-mail and Telegram; it names Telegram, Gmail and the mobile operator as channels/processors.

## Acceptance criteria

- [x] Empty name/contact/consent produce localized errors and no navigation.
- [x] A completed form opens Telegram and copies a readable request.
- [x] Keyboard and screen-reader users can operate the form.
- [x] No network request is made by the page itself.
- [x] Privacy page is linked and available in all locales.

## Out of scope

- Server-side lead storage, CRM sync or automatic email delivery (discussed separately; the current form still hands off client-side).
- File attachments.
- Phone calls or scheduling.

## Verification

Manual test in Chrome and Firefox, clipboard fallback test, keyboard pass, network panel confirms no form request. Contact links and JSON-LD verified in `docs/qa/2026-12-23-contact-credits.md`.
