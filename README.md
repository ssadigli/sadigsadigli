# Sadiq Sadiqli — Portfolio (Wix Studio Two)

Web developer və SMM mütəxəssisi Sadiq Sadiqli üçün portfolio saytı: layihələr, xidmətlər/paketlər, əlaqə və qiymət kalkulyatoru (PDF qəbz + WhatsApp sifarişi).

## Quruluş
- `packages/site-app/src/pages/` — səhifələr (home, about, projects, services, blog, contact, calculator)
- `packages/site-app/src/global/` — header, footer, menyu, tema (`theme.css`)
- `packages/site-code/src/extensions/site/components/` — xüsusi komponentlər (price-calculator, theme-toggle, calc-link)

## İşə salmaq
```bash
yarn install
yarn lint && yarn tsc && yarn build
```
Dəyişiklikləri Wix redaktoruna göndərmək: `wix origami import-site` (yalnız redaktorda saxlayır, dərc etmir).

## Qeyd
`node_modules`, `yarn.lock`, `_generated`, `.env*` və Wix-in daxili sənəd faylları repoya daxil edilməyib.
