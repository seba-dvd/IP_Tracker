# IP Tracker

Aplicatie care arata informatii despre o adresa IP sau un domeniu: locatia aproximativa, fusul orar cu data si ora locala, furnizorul de internet (ISP) si pozitia pe harta. Exista in trei variante, cate una pentru fiecare etapa: pagina web din etapa 1 (HTML, CSS si JavaScript), aplicatia web in React din etapa 2 si aplicatia mobila in React Native din etapa 3.

![IP Tracker - cautare dupa 8.8.8.8](docs/screenshot.png)

## Functionalitati

- Cautare dupa adresa IPv4, IPv6 sau domeniu; merge si un link intreg (`https://github.com/user` devine `github.com`)
- La pornire se afiseaza automat datele pentru IP-ul propriu
- Cardul cu rezultatul (adresa IP si locatia) si detaliile, fiecare cu iconita lui colorata: domeniul sau numele invers (hostname), ISP, locatia aproximativa, fusul orar, data si ora locala actualizate in fiecare secunda
- Harta cu locatia aproximativa a IP-ului: OpenStreetMap pe web, Google Maps (Android) sau Apple Maps (iOS) pe telefon
- Istoric cu ultimele 5 cautari, pastrat intre vizite; o cautare recenta se reface cu un click
- Tema luminoasa si intunecata, pastrata intre vizite
- Mesaje de eroare clare si blocuri de incarcare cat timp vin datele
- Design colorat si prietenos (teal si coral, carduri rotunjite cu umbra fina, fara gradient), adaptat pentru calculator, tableta si telefon

## Tehnologii

| | Etapa 1 (`vanilla/`) | Etapa 2: React (`web/`) | Etapa 3: React Native (`mobile/`) |
|---|---|---|---|
| Interfata | HTML, CSS, JavaScript | React 19 + Vite | React Native + Expo (SDK 58) |
| Harta | Leaflet | react-leaflet (Leaflet) | react-native-maps |
| Iconite | SVG scrise de mana | react-icons (Ionicons) | @expo/vector-icons (Ionicons) |
| Salvare locala | localStorage | localStorage | AsyncStorage |
| Teste | - | Vitest, pentru codul comun din `shared/` | aceleasi teste Vitest pentru `shared/` |

Datele vin de la [ip-api.com](https://ip-api.com/). Codul comun pentru web si mobil (validarea, cererea catre API, formatarea, istoricul si doua hook-uri React) este in `shared/` si este testat cu Vitest din `web/`.

## Rulare locala

Ai nevoie de Node.js (versiunea LTS) si, pentru aplicatia mobila, de aplicatia Expo Go pe telefon.

**Etapa 2 - web (React):**

```bash
cd web
npm install
npm run dev
```

apoi deschide http://localhost:5173. Testele: `npm test`.

**Etapa 3 - mobil (React Native):**

```bash
cd mobile
npm install
npx expo start
```

apoi scaneaza codul QR cu Expo Go (Android) sau cu camera (iPhone). Telefonul si calculatorul trebuie sa fie in aceeasi retea Wi-Fi; altfel foloseste `npx expo start --tunnel`.

**Etapa 1 (HTML, CSS, JavaScript):**

```bash
cd vanilla
python -m http.server 5500
```

apoi deschide http://localhost:5500 (sau foloseste Live Server din VS Code).

> Planul gratuit ip-api.com functioneaza doar prin HTTP si permite 45 de cereri pe minut. Pe o gazduire HTTPS (de exemplu GitHub Pages), browserul blocheaza cererile, iar aplicatia afiseaza un mesaj in acest sens.

## Structura proiectului

```text
IP_Tracker/
├── vanilla/     etapa 1: HTML, CSS si JavaScript, fara framework
├── shared/      cod comun pentru web si mobil: api.js, useGeoSearch.js, format.js, useClock.js, history.js
├── web/         etapa 2: aplicatia React (Vite): src/components, src/hooks, tests
├── mobile/      etapa 3: aplicatia React Native (Expo): App.js, src/components, src/hooks, theme.js
└── docs/        project charter, planul, arhitectura, jurnalele echipei, ghidurile etapelor 2 si 3 si captura de ecran
```

## Documentatie

| Document | Ce contine |
|---|---|
| [Project Charter](docs/project-charter/Project_Charter_IP_Tracker.md) ([PDF](docs/project-charter/Project_Charter_IP_Tracker.pdf)) | scopul, obiectivele, cerintele, livrabilele, riscurile, milestone-urile, partile interesate si aprobarea |
| [Planul proiectului](docs/plan-proiect.md) | zonele de cod ale fiecarui membru, fluxul Git, versiunile, sarcinile etapelor 2 si 3, Definition of Done |
| [Arhitectura](docs/arhitectura.md) | codul comun, contractul dintre componente, fluxul unei cautari, salvarea locala, erorile si testarea |
| [Ghidurile etapelor 2 si 3](docs/ghiduri/README.md) | pasii detaliati pentru M, R si D, pe web si pe mobil |
| [Propunere de functionalitati noi](docs/propunere-etapa-3.md) | noua functionalitati noi pentru web si mobil, planul pe membri si tabelul de decizie (inca nedecis) |

## Echipa

| Membru | GitHub | Etapa 1 | Etapa 2 (React) | Etapa 3 (React Native) | Jurnal |
|---|---|---|---|---|---|
| M | TudorMituleci | antetul si cautarea, temele, stilurile de baza, validarea si API-ul | scheletul web, designul (culori si tokeni), API-ul comun, hook-ul de cautare, antetul, cautarea si tema | scheletul mobil, tokenii de design, antetul, cautarea si tema | [jurnal-M.md](docs/jurnal-M.md) |
| R | adevaratulrazvanlrs | grid-ul, cardul de detalii cu ora locala, animatiile de incarcare, harta | cardul cu rezultatul, detaliile cu ora locala si harta | cardul cu rezultatul, detaliile cu ora locala, harta si blocurile de incarcare | [jurnal-R.md](docs/jurnal-R.md) |
| D | seba-dvd | istoricul, design-ul responsive, legarea modulelor, documentatia | istoricul, cardurile si asezarea in pagina, documentatia | istoricul, cardurile, zona sigura si actualizarea pachetelor Expo | [jurnal-D.md](docs/jurnal-D.md) |

In cod, comentariile de forma `R v2.2.0: ...` arata membrul care a scris blocul si versiunea in care a aparut. Explicatia completa se afla in jurnalul acelui membru, la versiunea respectiva. Ghidurile etapelor 2 si 3 sunt in [docs/ghiduri](docs/ghiduri/README.md).

## Etapele si cine ce a facut

Proiectul a avut trei etape. Fiecare membru a lucrat pe branch-ul lui (`M`, `R` sau `D`), iar partea lui a ajuns pe `main` printr-un pull request (lista este la [Versiuni](#versiuni)). Etapa 2 (aplicatia web in React) si etapa 3 (aplicatia mobila in React Native) au fost facute in paralel, in versiunile v2.0.0 - v2.3.0, si folosesc acelasi cod comun din `shared/`.

### Etapa 1 - HTML, CSS si JavaScript (`vanilla/`)

| Membru | Ce a facut | Fisiere |
|---|---|---|
| M (Mituleci Tudor) | pagina de inceput (antetul cu bara de cautare, alerta de eroare, tema luminoasa si intunecata, stilurile de baza), primul API (ipwho.is), apoi ip-api.com cu domenii, cache si validare stricta, scheletul pentru R si D | `theme.js`, `api.js`, prima versiune a `main.js`; in `index.html` antetul, alerta si grid-ul; in `styles.css` variabilele de design, antetul si alerta |
| R (Luncasu Razvan) | grid-ul, cardul de detalii cu ora locala, animatiile de incarcare (skeleton si spinner), harta Leaflet cu marker si zoom animat | `details.js`, `map.js`; in `index.html` cardul de detalii, harta si scriptul Leaflet; in `styles.css` grid-ul, cardul, harta si incarcarea |
| D (Pilat David) | istoricul cautarilor, design-ul responsive, dimensiunea si tema hartii, `main.js` final care leaga modulele, documentatia | `history.js`, `main.js` (versiunea finala); in `index.html` istoricul; in `styles.css` harta, istoricul si partea responsive; README-ul si jurnalele |

### Etapa 2 - React (`web/`)

| Membru | Ce a facut | Fisiere |
|---|---|---|
| M (Mituleci Tudor) | scheletul proiectului, designul (culori, colturi, umbre), validarea cautarii si cererea catre ip-api.com, starea cautarii, antetul, bara de cautare si tema | `vite.config.js`, `index.html`, `main.jsx`, `App.jsx`, `index.css`, `Header.jsx`, `Header.css`, `SearchBar.jsx`, `ThemeToggle.jsx`, `useTheme.js`; `shared/api.js`, `shared/useGeoSearch.js`, `tests/api.test.js` |
| R (Luncasu Razvan) | cardul cu rezultatul, detaliile cu ora locala si harta (react-leaflet) | `ResultSummary`, `DetailsPanel` si `MapPanel` (`.jsx` si `.css`); `shared/format.js`, `shared/useClock.js`, `tests/format.test.js` |
| D (Pilat David) | istoricul salvat in localStorage, cautarile recente ca pastile, cardurile si asezarea pe desktop, tableta si telefon | `useHistory.js`, `RecentSearches.jsx`, `RecentSearches.css`, `App.css`; `shared/history.js`, `tests/history.test.js` |

### Etapa 3 - React Native (`mobile/`)

| Membru | Ce a facut | Fisiere |
|---|---|---|
| M (Mituleci Tudor) | scheletul Expo (cu accesul la codul din `shared/`), designul, antetul, bara de cautare si tema salvata in AsyncStorage | `app.json`, `package.json`, `metro.config.js`, `index.js`, `App.js`, `theme.js`, `ThemeContext.js`, `Header.js`, `SearchBar.js`, `ThemeToggle.js` |
| R (Luncasu Razvan) | cardul cu rezultatul, detaliile cu ora locala, harta (react-native-maps) si blocurile de incarcare | `ResultSummary.js`, `DetailsPanel.js`, `MapPanel.js`, `Skeleton.js` |
| D (Pilat David) | istoricul salvat in AsyncStorage, cautarile recente ca pastile, cardurile, zona sigura si bara de stare, actualizarea pachetelor Expo | `useHistory.js`, `RecentSearches.js`, `Panel.js`, `App.js`; versiunile Expo din `package.json` |

Aplicatia mobila foloseste aceeasi logica din `shared/` ca aplicatia web: validarea si cererea catre ip-api.com (M), textele afisate si ceasul (R), istoricul (D).

Documentatia: ghidurile din `docs/ghiduri/` sunt scrise de M; README-ul, planul, arhitectura, project charter-ul si propunerea de functionalitati noi, de D. Comentariile cu membrul si versiunea din codul etapelor 2 si 3 si sectiunile pe etape din README au fost adaugate de M ([#15](https://github.com/seba-dvd/IP_Tracker/pull/15), [#16](https://github.com/seba-dvd/IP_Tracker/pull/16)).

## Limitari cunoscute

- Planul gratuit ip-api.com merge doar prin HTTP. Aplicatia mobila functioneaza in Expo Go; un build instalabil (APK sau iOS) ar bloca cererile, pentru ca `mobile/app.json` nu are o exceptie pentru HTTP.
- Locatia este aproximativa: vine din adresa IP (de obicei orasul furnizorului de internet), nu din GPS.
- Istoricul compara textul exact, asa ca `GitHub.com` si `github.com` apar ca doua cautari diferite.
- Testele automate acopera codul comun din `shared/`; ecranele se verifica manual, in browser si in Expo Go (lista de verificari este in [planul proiectului](docs/plan-proiect.md#verificarea-finală)).

## Versiuni

Etapele 2 (web) si 3 (mobil) au fost facute in paralel, deci versiunile v2.0.0 - v2.3.0 le contin pe amandoua.

| Versiune | Membru | Pull request | Ce aduce |
|---|---|---|---|
| v1.0.0 | M | - | pagina de inceput: antetul, bara de cautare, tema light / dark, design de baza |
| v1.1.0 | M | - | primul API de geolocalizare (ipwho.is), butonul de tema functional |
| v1.2.0 | M | [#1](https://github.com/seba-dvd/IP_Tracker/pull/1), [#2](https://github.com/seba-dvd/IP_Tracker/pull/2) | scheletul pentru R si D, tema prin theme.js, domenii prin ip-api.com, cache si validare stricta |
| v1.3.0 | R | [#3](https://github.com/seba-dvd/IP_Tracker/pull/3), [#4](https://github.com/seba-dvd/IP_Tracker/pull/4) | grid-ul, cardul de detalii cu ora locala, animatiile de incarcare, harta cu marker si zoom animat |
| v1.4.0 | D | [#5](https://github.com/seba-dvd/IP_Tracker/pull/5) | stilurile hartii, istoricul cautarilor, design-ul responsive, main.js final, documentatia |
| v2.0.0 | M | [#7](https://github.com/seba-dvd/IP_Tracker/pull/7) | scheletul pentru React si React Native, codul comun din shared/, designul teal si coral |
| v2.1.0 | M | [#8](https://github.com/seba-dvd/IP_Tracker/pull/8) | API-ul comun, hook-ul de cautare, antetul, bara de cautare si tema (web si mobil) |
| v2.2.0 | R | [#9](https://github.com/seba-dvd/IP_Tracker/pull/9) | cardul cu rezultatul, detaliile cu ora locala si harta (web si mobil) |
| v2.3.0 | D | [#10](https://github.com/seba-dvd/IP_Tracker/pull/10) | istoricul, cardurile si asezarea in pagina (web si mobil), README-ul etapelor 2 si 3 |

Fara versiune noua (documentatie sau intretinere): ghidurile etapelor 2 si 3 ([#6](https://github.com/seba-dvd/IP_Tracker/pull/6), M), actualizarile pachetelor Expo ([#11](https://github.com/seba-dvd/IP_Tracker/pull/11), [#12](https://github.com/seba-dvd/IP_Tracker/pull/12), D), comentariile din cod si README-ul pe etape ([#15](https://github.com/seba-dvd/IP_Tracker/pull/15), [#16](https://github.com/seba-dvd/IP_Tracker/pull/16), M).

## Licenta

MIT, pe numele intregii echipe; vezi [LICENSE](LICENSE).
