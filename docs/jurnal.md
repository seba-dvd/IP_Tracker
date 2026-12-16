# Jurnal – IP Tracker

## 2026-11-24 — Evaluarea etapei 2
**Obiectiv:** să notez starea după etapa 2 și ce trebuie corectat întâi.
**Făcut:**
- Am verificat istoricul (partea D) → dublurile cu majuscule sau link trec de `addQuery`; testul acoperă doar dubluri identice.
- Am verificat build-urile standalone → ip-api.com pe HTTP e blocat fără excepție cleartext în `mobile/app.json`.

**A picat / abandonat:** —
**Decizii:** niciuna nouă; etapa 3 așteaptă votul echipei.
**Următorul pas:** normalizarea căutării înainte de salvarea în istoric, cu test pentru variantele cu majuscule și link.
