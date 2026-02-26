# Finalize MVP Spec

## Why
The application is mostly complete according to the Master Plan, but several frontend pages suffer from a runtime error (`TypeError`) due to synchronous access of `params` in Server Components. This is a known issue in recent Next.js environments (especially when preparing for or using features from Next.js 15+). We need to ensure stability across the entire application.

## What Changes
- Update **all** Page components to treat `params` as a `Promise` and `await` it before usage.
- Affected pages:
  - `frontend/app/[locale]/admin/page.tsx`
  - `frontend/app/[locale]/cancel/page.tsx`
  - `frontend/app/[locale]/faq/page.tsx`
  - `frontend/app/[locale]/(legal)/terms/page.tsx`
- Verify `frontend/lib/i18n.ts` handles invalid locales gracefully (already done in layout, but good to double check usage).

## Impact
- **Stability**: Eliminates runtime crashes on Admin, Cancel, FAQ, and Terms pages.
- **Future-proof**: Aligns with Next.js 15 breaking changes regarding dynamic route parameters.

## ADDED Requirements
### Requirement: Async Params Handling
All page components under `app/[locale]/` SHALL define `params` prop as `Promise<{ locale: Locale, ... }>` and `await` it before destructuring.

#### Scenario: Navigate to FAQ
- **WHEN** user visits `/en/faq`
- **THEN** the page renders the FAQ list without error.

## MODIFIED Requirements
### Requirement: Admin Page
- **Modification**: Update to async component signature.

### Requirement: Legal Pages
- **Modification**: Update Privacy and Terms pages to async component signature.
