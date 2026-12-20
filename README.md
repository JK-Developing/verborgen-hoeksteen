# De Verborgen Hoeksteen 🗝️

Bijbelse escape-missies voor de kinderclub van **De Hoeksteen** (CGK Maarssen), voor kinderen van 5 tot en met 11 jaar.

De kinderen spelen een geheime huiskerk in een land waar de Bijbel verboden is. Per missie kraken ze drie sloten en een kist rond een bijbelverhaal. Elke missie duurt ongeveer 45 minuten en heeft een groene route (5–7 jaar) en een blauwe route (8–11 jaar).

**Website:** https://jk-developing.github.io/verborgen-hoeksteen/

## Missies

| # | Operatie | Verhaal |
|---|---|---|
| 1 | Regenboog | Noach en de ark (Genesis 6–9) |
| 2 | Mantel | Jozef en zijn broers (Genesis 37–45) |
| 3 | Leeuwenkuil | Daniël in de leeuwenkuil (Daniël 6) |
| 4 | Grote Vis | Jona (Jona 1–4) |
| 5 | Kroon | Ester (Ester 2–9) |
| 6 | Open Deur | Petrus bevrijd (Handelingen 12) |
| 7 | Godshuis | Salomo bouwt de tempel + speurtocht in de kerkzaal |

## Techniek

- [Hugo](https://gohugo.io) met een eigen thema in `themes/hoeksteen`.
- Wordt automatisch gepubliceerd op GitHub Pages via `.github/workflows/hugo.yml` bij elke push naar `main`.
- De sloten controleren codes in de browser met SHA-256. De antwoorden staan dus niet leesbaar in de HTML.

### Eenmalig instellen

Ga in GitHub naar **Settings → Pages** en kies bij **Source** voor **GitHub Actions**.

### Lokaal bekijken

```bash
hugo server
```

Open daarna http://localhost:1313/verborgen-hoeksteen/

### Een missie toevoegen

Maak een nieuw bestand in `content/missies/` (kijk naar een bestaande missie als voorbeeld). Bruikbare shortcodes:

- `{{% bericht %}} ... {{% /bericht %}}`: geheim bericht op perkament
- `{{% route groen %}} ... {{% /route %}}` en `{{% route blauw %}}`: opdracht per leeftijd
- `{{< plaatje >}}🐑 🐑{{< /plaatje >}}`: grote emoji om te tellen
- `{{< code >}}22 5 5 18{{< /code >}}`: geheimschrift in vakjes (`/` = spatie)
- `{{< slot nr="1" antwoord="8" invoer="numeric" />}}`: slot (meerdere antwoorden met `|`)
- `{{% kist antwoord="8403" %}} schat {{% /kist %}}`: kist die de beloning toont
