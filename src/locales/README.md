We use a server-side-based generator to use these language files to render pages with the selected translations.

To add a language, copy `en.json`, translate its messages, update the `Info` fields, and add the [ISO 639-1](https://ru.wikipedia.org/wiki/%D0%A1%D0%BF%D0%B8%D1%81%D0%BE%D0%BA_%D0%BA%D0%BE%D0%B4%D0%BE%D0%B2_ISO_639-1) language code to `Locales` in `src/constants/locales.ts`.
After that, run `bun run build` (or use another package manager).
