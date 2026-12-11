# Balkan Legends Roleplay – uputstvo

## KORAK 1 – Osnivač

Na Netlify-u (Environment variables) postavi:

- `FOUNDER_EMAILS` – email osnivača (više emailova odvoji zarezom)
- `FOUNDER_PASSWORD` – lozinka kojom se osnivač prijavljuje na sajt

## KORAK 1b – Emailovi (potvrda naloga i nova lozinka), oko 3 minute

1. Na Google nalogu uključi **2-Step Verification**.
2. Na <https://myaccount.google.com/apppasswords> napravi **App Password**.
   To je posebna lozinka od 16 slova samo za sajt. Tvoja prava Gmail lozinka se nigdje ne koristi.
3. Na Netlify-u dodaj:
   - `GMAIL_USER` – tvoj Gmail
   - `GMAIL_APP_PASSWORD` – tih 16 slova (razmaci nisu bitni)
4. Uradi novi deploy da sajt pročita nove varijable.

Ako `GMAIL_USER` ili `GMAIL_APP_PASSWORD` nisu postavljeni, nalozi rade odmah, bez potvrde emaila.

### Kako radi za nove naloge

- Igrač napravi nalog i vidi poruku "Provjeri email".
- Na mail mu stigne email "Potvrdi svoj nalog", sa logom servera i dugmetom.
- Klikne dugme, nalog se potvrdi i odmah je prijavljen na sajtu (link važi 48 sati).
- Dok ne potvrdi, ne može se prijaviti, ali ima dugme "Pošalji link ponovo".
- Ispod dugmeta za prijavu je "Zaboravljena lozinka?": stigne link za novu lozinku,
  koji važi 1 sat i radi samo jednom.
- Ako neko ukuca tuđi email, taj nalog ostaje nepotvrđen i pravi vlasnik ga može ponovo napraviti.
- Isti email može dobiti najviše 3 emaila na sat, da niko ne može spamovati preko sajta.
