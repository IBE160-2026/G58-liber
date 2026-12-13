# Grense på innloggingsforsøk

13. desember 2026. Lukker et funn fra Story 5.1 (`deferred-work.md`).

## Problem

Innloggingsskjemaet går gjennom en Server Function som kaller `auth.api.signInEmail`. Better Auths innebygde grense virker bare på HTTP-ruten. En test viste at riktig passord ble godtatt etter fem feil.

## Valg

- **Hook i Better Auth**, så grensen gjelder både skjemaet og `/api/auth/sign-in/email`.
- **5 forsøk på 15 minutter** (`LOGIN_MAX_ATTEMPTS`). Vellykket innlogging nullstiller.
- **Én teller for hele innloggingen**, siden det bare finnes én konto. Da kan grensen ikke omgås ved å bytte e-post eller adresse. Prisen: andre kan stenge ute admin i 15 minutter.
- **I minnet**, uten migrering. Omstart nullstiller.
- **Egen melding** ved sperre, så Andreas skjønner hva som skjer. Den sier ikke om e-posten finnes.

## Før lansering

Med flere servere må telleren ligge i databasen. Vurder grense per IP hos verten.
