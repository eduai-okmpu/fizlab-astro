# FizLab: физика зертханасы 7–11

7–11 сыныптарға арналған 293 зертханалық, практикалық, виртуалды және зерттеу жұмысының каталогы (қазақша және ағылшынша).
A catalogue of 293 physics labs for grades 7–11, in Kazakh and English, built with [Astro](https://astro.build) as a static site.

## Құрылымы / Structure

```
src/content/labs/<slug>.md   бір жұмыс = бір файл (293 файл) / one lab per file
src/content.config.ts        жұмыс өрістерінің сызбасы / the fields every lab must have
src/pages/[lang]/index.astro каталог: /kk/ және /en/
src/pages/[lang]/lab/[slug].astro  әр жұмыстың беті: /kk/lab/<slug>/
src/lib/catalogue-render.ts  каталог кестесі (құрастыруда да, браузерде де) / table markup, build + browser
src/i18n/kk.json, en.json    интерфейс мәтіндері / UI strings
src/kit/                     интерактивті жұмыстарға ортақ код / shared code for interactive labs
src/labs/registry.ts         дайын интерактивті жұмыстардың тізімі / which labs have an interactive part
legacy/data.js               ескі бір файлдық сайттың деректері / data from the old single-file site
scripts/migrate-from-datajs.mjs  legacy/data.js → src/content/labs/*.md
```

Жаңа жұмыс қосу: `src/content/labs/` ішіне жаңа `.md` файл қосыңыз. Сайт оны өзі тізімге және жаңа бетке шығарады.
To add a lab, add one `.md` file to `src/content/labs/`; the catalogue and its page appear on the next build.

Интерактивті бөлік қосу: `src/labs/<slug>/index.ts` файлында `mount(el, { lang, onResult })` және `destroy()` функцияларын жазып, `src/labs/registry.ts` ішіне бір жол қосыңыз (`src/kit/types.ts` қараңыз).
To add an interactive part, write `src/labs/<slug>/index.ts` that exports `mount` and `destroy` (see `src/kit/types.ts`) and register it in `src/labs/registry.ts`. It loads only on that lab's page.

3D зертхана: `src/kit3d/` — ортақ бөлме, қабырғадағы табло және құралдар (three.js); `src/scenes/` — әр жұмыстың 3D көрінісі. Жұмыс `c.view3d(() => ({ ... }))` арқылы күйін береді. Карточка суреттері `public/thumbs/<slug>.webp`.
3D lab: `src/kit3d/` holds the shared room, the wall board and the instruments; `src/scenes/` holds one scene per lab. A lab passes its state with `c.view3d(() => ({ ... }))`. Card pictures are `public/thumbs/<slug>.webp`.

## Командалар / Commands

| Команда | Не істейді |
| --- | --- |
| `npm install` | тәуелділіктерді орнату / install |
| `npm run dev` | localhost:4321 мекенжайында жергілікті сервер / dev server |
| `npm run build` | `dist/` ішіне дайын сайт / build to `dist/` |
| `npm run preview` | дайын сайтты жергілікті көру / preview the build |

## Жариялау / Deploy

Сайт статикалық, кез келген хостингке қояды. Cloudflare Pages: build command `npm run build`, output `dist`.
GitHub Pages ішкі жолда жұмыс істесе: `BASE_PATH=/fizlab-astro npm run build`.

Сайт тек ашық (жарық) түсте. Тұрақты интерфейс мәтінінде «PhET» сөзі жоқ.
