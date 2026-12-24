# Resumé, a free resume builder

Fill in your details once, switch between 20 templates, and download a PDF with real, selectable text.
Resumes are saved in the browser. There are no accounts.

## Run it

```sh
npm install
npm run dev     # local preview
npm test        # unit tests
npm run build
```

## How it fits together

- `src/pages/Builder.tsx`: the builder, saving, and undo
- `src/components/resume/templates/`: the 20 templates. The four newest are built from `kit.tsx`; shared helpers are in `shared.tsx`
- `src/lib/paginate.ts`: splits a resume into A4 pages. The preview, print and PDF all use it.
- `src/lib/sections.ts` and `src/components/resume/arrangeSections.ts`: section order, hiding and custom sections
- `src/lib/import/`: reads PDF and Word resumes on the device, with no AI. `readPdf.ts` works out columns, `parseLines.ts` sorts lines into sections.
- `src/lib/backup.ts`: backup and restore
- `src/data/examples.ts`: the example resumes
- `src/lib/pdf.ts`: draws those pages as a text-based PDF
- `src/assets/fonts/`: the bundled fonts, so every device gives the same result
- `supabase/functions/`: the AI features (writing, tailoring, and an optional second try at an import), through Lovable's AI gateway

## AI usage limits

`supabase/migrations/20261224160000_ai_usage_limits.sql` must be applied for the full limits to work.
Until then the functions use a looser in-memory limit. Change the defaults with these function secrets:

| Secret | Default | Applies to |
| --- | --- | --- |
| `AI_HOURLY_LIMIT` | 10 | each visitor |
| `AI_DAILY_LIMIT` | 20 | each visitor |
| `AI_TOTAL_DAILY_LIMIT` | 40 | everyone together |
