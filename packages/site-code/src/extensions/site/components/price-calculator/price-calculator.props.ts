import type { Direction } from '@wix/editor-react-types';

export type WebOption = { label?: string; price?: number };
export type BillingOption = { label?: string; discount?: number; note?: string };
export type SmmService = { label?: string; shortName?: string; hint?: string; price?: number; quantity?: number };

export type PriceCalculatorProps = {
  id: string;
  className?: string;
  direction?: Direction;
  tabWebTitle?: string;
  tabWebHint?: string;
  tabSmmTitle?: string;
  tabSmmHint?: string;
  webTypeTitle?: string;
  webTypeHint?: string;
  webTechTitle?: string;
  webTechHint?: string;
  webPagesTitle?: string;
  webPagesHint?: string;
  webPagesInfoTitle?: string;
  webPagesInfoHint?: string;
  webDesignTitle?: string;
  webFeaturesTitle?: string;
  webBillingTitle?: string;
  smmMonthsTitle?: string;
  smmMonthsHint?: string;
  smmMonthsInfoTitle?: string;
  smmMonthsInfoHint?: string;
  smmServicesTitle?: string;
  smmServicesHint?: string;
  webSummaryTitle?: string;
  smmSummaryTitle?: string;
  currency?: string;
  discountLabel?: string;
  noDiscountLabel?: string;
  orderLabel?: string;
  decreaseLabel?: string;
  increaseLabel?: string;
  summaryTypeLabel?: string;
  summaryTechLabel?: string;
  summaryPagesLabel?: string;
  summaryDesignLabel?: string;
  summaryBillingLabel?: string;
  pagesUnit?: string;
  monthUnit?: string;
  perMonthUnit?: string;
  smmDurationLabel?: string;
  smmEmptyLabel?: string;
  monthlyNoteLabel?: string;
  monthlyNoteZero?: string;
  webMonthlyNotePrefix?: string;
  webMonthlyNoteSuffix?: string;
  webYearlyNote?: string;
  orderIntroWeb?: string;
  orderIntroSmm?: string;
  orderFeaturesLabel?: string;
  orderNoFeatures?: string;
  orderServicesLabel?: string;
  orderNoServices?: string;
  orderOldPriceLabel?: string;
  orderDiscountLabel?: string;
  orderFinalLabel?: string;
  perMonthItemUnit?: string;
  whatsappNumber?: string;
  receiptTitle?: string;
  receiptNumberLabel?: string;
  receiptDateLabel?: string;
  receiptSellerName?: string;
  receiptSellerRole?: string;
  receiptFooter?: string;
  receiptWhatsappNote?: string;
  receiptFileName?: string;
  /** @min 0 */
  extraPagePrice?: number;
  webTypes?: Array<WebOption>;
  webTechs?: Array<WebOption>;
  webDesigns?: Array<WebOption>;
  webFeatures?: Array<WebOption>;
  webBilling?: Array<BillingOption>;
  smmServices?: Array<SmmService>;
  elementProps?: {
    priceCalculatorTab?: { className?: string };
    priceCalculatorOption?: { className?: string };
    priceCalculatorSummary?: { className?: string };
    priceCalculatorFinalPrice?: { className?: string };
    priceCalculatorOrderButton?: { className?: string };
  };
};

export const defaultProps = {
  tabWebTitle: "1. Veb Sayt Kalkulyatoru",
  tabWebHint: "Tip, texnologiya, səhifə sayı, dizayn və funksionallıq",
  tabSmmTitle: "2. SMM Kalkulyatoru",
  tabSmmHint: "Aylıq müddət, post, Reels, story və target reklamlar",
  webTypeTitle: "Veb saytın tipi",
  webTypeHint: "Tək səhifəlik (Landing) 0 nöqtəsidir",
  webTechTitle: "İstifadə ediləcək texnologiya",
  webTechHint: "Platforma seçimi",
  webPagesTitle: "Səhifə sayı",
  webPagesHint: "Min: 1 (1 səhifə = 0 AZN, hər əlavə +50 AZN)",
  webPagesInfoTitle: "Səhifə sayı",
  webPagesInfoHint: "Tək səhifə başlanğıc nöqtəsidir (0 AZN)",
  webDesignTitle: "Dizayn mürəkkəbliyi",
  webFeaturesTitle: "Xüsusiyyətlər və funksionallıqlar",
  webBillingTitle: "Ödəniş planı (Texniki dəstək + Domen/Hostinq daxil)",
  smmMonthsTitle: "Xidmət müddəti (Ay)",
  smmMonthsHint: "3+ ay: 10% • 6+ ay: 15% • 12+ ay: 20% endirim",
  smmMonthsInfoTitle: "Neçə aylıq xidmət?",
  smmMonthsInfoHint: "Daha uzun müddətdə daha yüksək endirim",
  smmServicesTitle: "Aylıq xidmətlər və miqdarları",
  smmServicesHint: "İstədiyiniz sayı seçin (Min: 0)",
  webSummaryTitle: "Veb Sayt Təxmini Qiyməti",
  smmSummaryTitle: "SMM Paketi Təxmini Qiyməti",
  currency: "AZN",
  discountLabel: "Endirim tətbiq edildi",
  noDiscountLabel: "Endirim üçün xidmət seçin",
  orderLabel: "💬 WhatsApp ilə Sifariş et",
  decreaseLabel: "Azalt",
  increaseLabel: "Artır",
  summaryTypeLabel: "Sayt tipi",
  summaryTechLabel: "Texnologiya",
  summaryPagesLabel: "Səhifə sayı",
  summaryDesignLabel: "Dizayn",
  summaryBillingLabel: "Ödəniş planı",
  pagesUnit: "səhifə",
  monthUnit: "ay",
  perMonthUnit: "AZN/ay",
  smmDurationLabel: "Xidmət müddəti",
  smmEmptyLabel: "Xidmət və ya müddət seçilməyib",
  monthlyNoteLabel: "Endirimli aylıq ortalama",
  monthlyNoteZero: "Müddət 0 ay seçilib.",
  webMonthlyNotePrefix: "Aylıq bölünmə ilə təxminən",
  webMonthlyNoteSuffix: "AZN / ay (12 ay)",
  webYearlyNote: "İllik birdəfəlik ödənişdə maksimum 20% endirim daxildir.",
  orderIntroWeb: "Salam! Veb sayt kalkulyatoru vasitəsilə sifariş vermək istəyirəm:",
  orderIntroSmm: "Salam! SMM kalkulyatoru vasitəsilə sifariş vermək istəyirəm:",
  orderFeaturesLabel: "Funksionallıqlar",
  orderNoFeatures: "Əlavə funksionallıq seçilməyib",
  orderServicesLabel: "Seçilmiş xidmətlər",
  orderNoServices: "Xidmət seçilməyib",
  orderOldPriceLabel: "Əvvəlki qiymət",
  orderDiscountLabel: "Endirim",
  orderFinalLabel: "Yekun qiymət",
  perMonthItemUnit: "ədəd/ay",
  whatsappNumber: "994998897900",
  receiptTitle: "Sifariş qəbzi",
  receiptNumberLabel: "Qəbz №",
  receiptDateLabel: "Tarix",
  receiptSellerName: "Sadiq Sadiqli",
  receiptSellerRole: "Web developer və SMM mütəxəssisi",
  receiptFooter: "Qiymətlər təxminidir və razılaşma ilə dəyişə bilər. Təşəkkür edirik!",
  receiptWhatsappNote: "Sifarişin qəbzi (PDF) bu söhbətə əlavə olunur.",
  receiptFileName: "qebz",
  extraPagePrice: 50,
  webTypes: [{"label":"Landing Page","price":0},{"label":"Portfolio","price":120},{"label":"Bloq","price":160},{"label":"Biznes","price":280}],
  webTechs: [{"label":"Wix","price":300},{"label":"Weebly","price":260},{"label":"WordPress","price":420},{"label":"Shopify","price":550},{"label":"0-dan kodlama","price":750}],
  webDesigns: [{"label":"Sadə / Minimal","price":0},{"label":"Müasir Dizayn","price":220},{"label":"Premium UI/UX","price":450}],
  webFeatures: [{"label":"SEO Optimizasiya","price":120},{"label":"Çoxdilli dəstək","price":180},{"label":"Onlayn ödəniş","price":250},{"label":"Admin Panel","price":200},{"label":"WhatsApp / Çat","price":60},{"label":"Rezervasiya","price":150},{"label":"Analitika / Pixel","price":70},{"label":"Açıq/Tünd Rejim","price":80}],
  webBilling: [{"label":"Aylıq ödəniş","discount":10,"note":"10% endirim • Aylıq bölünmə"},{"label":"İllik ödəniş","discount":20,"note":"20% böyük endirim"}],
  smmServices: [{"label":"Post dizaynı (ədəd / ay)","shortName":"Post dizaynı","hint":"25 AZN / ədəd","price":25,"quantity":8},{"label":"Reels / TikTok video çəkiliş və montaj (ədəd / ay)","shortName":"Reels / TikTok video","hint":"70 AZN / ədəd","price":70,"quantity":4},{"label":"Story dizaynı və paylaşımı (ədəd / ay)","shortName":"Story dizaynı","hint":"10 AZN / ədəd","price":10,"quantity":12},{"label":"Target reklam idarəetməsi (kampaniya / ay)","shortName":"Target reklam kampaniyası","hint":"120 AZN / kampaniya (reklam büdcəsi xaric)","price":120,"quantity":1},{"label":"Peşəkar foto çəkiliş (sessiya / ay)","shortName":"Foto çəkiliş sessiyası","hint":"150 AZN / sessiya","price":150,"quantity":0},{"label":"Kontent plan & Kopiraytinq (paket / ay)","shortName":"Kontent plan & Kopiraytinq","hint":"90 AZN / paket","price":90,"quantity":1},{"label":"Səhifə idarəetməsi və DM cavablama (platforma)","shortName":"Səhifə idarəetməsi","hint":"80 AZN / platforma","price":80,"quantity":1}],
} satisfies Omit<PriceCalculatorProps, 'id' | 'className'>;
