# v0-tgi

This is a [Next.js](https://nextjs.org) project bootstrapped with [v0](https://v0.app).

## Built with v0

This repository is linked to a [v0](https://v0.app) project. You can continue developing by visiting the link below -- start new chats to make changes, and v0 will push commits directly to this repo. Every merge to `main` will automatically deploy.

[Continue working on v0 →](https://v0.app/chat/projects/prj_G19spy74wspVGoIHfXBF07U0RARe)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

## Learn More

To learn more, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
- [v0 Documentation](https://v0.app/docs) - learn about v0 and how to use it.

<a href="https://v0.app/chat/api/kiro/clone/Sem00n/v0-tgi" alt="Open in Kiro"><img src="https://pdgvvgmkdvyeydso.public.blob.vercel-storage.com/open%20in%20kiro.svg?sanitize=true" /></a>

## Languages (Arabic / English)

The site is bilingual. Every page lives under a locale segment:

- `/en/...` English (default)
- `/ar/...` Arabic, right to left

`proxy.ts` sends any request without a locale to the visitor's language: the
`saved NEXT_LOCALE` cookie first, then the browser's `Accept-Language`, then
English. `/` therefore never renders on its own.

### Where the copy lives

| File | Contents |
| --- | --- |
| `lib/i18n/messages/en.ts` | Every visible English string |
| `lib/i18n/messages/ar.ts` | The same keys in Arabic (typed against `en`, so a missing key fails the build) |
| `lib/i18n/config.ts` | Locale list, direction, cookie name, path helpers |
| `lib/i18n/index.ts` | `getMessages(locale)` and the `{placeholder}` filler |
| `lib/content.ts` | Merges the structural data in `lib/data.ts` and `lib/products.ts` with the copy |

`lib/data.ts` and `lib/products.ts` hold ids, images, links and specification
values only. To change wording, edit the message files; to add a machine, edit
the structural files and add its copy to both message files.

Machine names and model numbers stay in Latin script in both languages.

### Adding a string

1. Add the key to `en.ts`.
2. Add the same key to `ar.ts` (TypeScript will tell you if you forget).
3. Use it: `const { messages } = useI18n()` in a client component, or
   `getMessages(locale)` in a server component.

### Language switcher

`components/i18n/language-switcher.tsx`, shown in the header, the mobile menu
and the footer. It writes the `NEXT_LOCALE` cookie and pushes the same path in
the other locale, so the visitor keeps their place and their choice.
