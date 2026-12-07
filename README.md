# Kotinäyttö

Moduulinen kotinäyttö, josta näkee perheen menot suoraan kalenterinäkymässä.

<img width="1208" height="577" alt="image" src="https://github.com/user-attachments/assets/b0f976d6-476f-49dc-91f5-296e38d49eb2" />


## Kehitys

Teknologiat: [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vite](https://vite.dev/) ja [Vitest](https://vitest.dev/).

```bash
npm install        # asenna riippuvuudet
npm run dev        # kehityspalvelin
npm run typecheck  # TypeScript-tyyppitarkistus
npm run lint       # ESLint
npm test           # yksikkötestit
npm run build      # tyyppitarkistus + tuotantobuild
```

CI ajaa lintin, tyyppitarkistuksen, testit ja buildin jokaiselle pull requestille ja pushille `develop`- ja `main`-haaroihin.

### Google-kalenterin yhdistäminen

Kirjautumisen ja tokenit hoitaa pieni backend (Netlify Functions, kansio `netlify/`). Google-kirjautuminen tehdään kerran, ja palvelin säilyttää refresh tokenin ([Netlify Blobs](https://docs.netlify.com/blobs/overview/)) ja uusii access tokenin itse, joten näytöllä ei tarvitse kirjautua uudelleen. Selain ei näe Googlen tokeneita eikä client secretiä. Sovellus pyytää vain kalenterin lukuoikeuden (`calendar.readonly`). Ilman backendiä (`npm run dev`) sovellus näyttää mock-datan.

Rajapinnat: `GET /api/events`, `GET /api/auth/start`, `GET /api/auth/callback` ja `POST /api/disconnect`. Tapahtumat ja yhteyden katkaisu vaativat **näyttöavaimen** (jaettu salasana, otsikko `x-display-key`), jottei kukaan muu pääse lukemaan kalenteria julkisesta osoitteesta.

**Käyttöönotto**

1. Google Cloud Consolessa: ota käyttöön **Google Calendar API** ja luo **OAuth client ID** (tyyppi _Web application_). Lisää _Authorized redirect URIs_ -kohtaan `http://localhost:8888/api/auth/callback` ja `https://kotinaytto.netlify.app/api/auth/callback`.
2. Siirrä OAuth-sovellus _In production_ -tilaan (_Testing_-tilassa refresh token vanhenee 7 päivässä).
3. Luo näyttöavain, esim. `node -e "console.log(require('crypto').randomBytes(24).toString('base64url'))"`.
4. Netlifyssä (Site configuration → Environment variables) lisää `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` ja `DISPLAY_ACCESS_KEY` (kaksi jälkimmäistä merkitään _Contains secret values_) ja deployaa uudelleen. Mallina `.env.example`.
5. Avaa näyttölaitteella `https://kotinaytto.netlify.app/#key=<näyttöavain>` (avain tallentuu laitteelle ja poistuu osoiterivistä), paina **Yhdistä Google-kalenteri** ja anna lupa.

**Paikallinen testaus:** kopioi `.env.example` tiedostoksi `.env`, täytä arvot ja aja `npx netlify-cli dev`. Avaa `http://localhost:8888` (ei 5173, koska functionit toimivat vain Netlify-palvelimen kautta).

### Asennus puhelimelle (kokoruutu)

Sivu on asennettava web-sovellus (PWA), joka avautuu ilman selaimen osoitepalkkia. Avaa `https://kotinaytto.netlify.app/#key=<näyttöavain>` puhelimen selaimessa ja valitse Chromessa valikosta (⋮) **Asenna sovellus** (tai **Lisää aloitusnäytölle**), Safarissa jakovalikosta **Lisää koti-valikkoon**. Käynnistä sovellus sen jälkeen aloitusnäytön kuvakkeesta. Jos olet jo asentanut pikakuvakkeen aiemmin, poista se ja asenna uudelleen.

Projekti on henkilökohtainen oppimisprojekti. Projektia ei ole tarkoitettu kaupalliseen käyttöön.