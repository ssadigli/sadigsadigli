import React, { useState } from 'react';
import type { FC } from 'react';
import clsx from 'clsx';
import styles from './price-calculator.module.css';
import type { PriceCalculatorProps } from './price-calculator.props';
import { downloadReceipt } from './receipt';

type PartProps = { className?: string };
type CalcTab = 'web' | 'smm';
type SummaryRow = { name: string; value: string };

const MINUS = '\u2212';
const PLUS = '+';
const WEB_ICON = '\u{1F4BB}';
const SMM_ICON = '\u{1F4F1}';
const BULLET = '\u2022';

const toNum = (value: number | undefined): number => (typeof value === 'number' && Number.isFinite(value) ? value : 0);
const toInt = (raw: string, min: number): number => {
  const parsed = parseInt(raw, 10);
  return Number.isNaN(parsed) || parsed < min ? min : parsed;
};
const priceText = (amount: number, currency: string): string => `${amount} ${currency}`;

type PillProps = {
  label?: string;
  note: string;
  selected: boolean;
  onSelect: () => void;
  part?: PartProps;
};

const Pill: FC<PillProps> = ({ label, note, selected, onSelect, part }) => (
  <button
    type="button"
    {...part}
    className={clsx('price-calculator-option', styles.pill, selected && styles.pillSelected, part?.className)}
    aria-pressed={selected}
    onClick={onSelect}
  >
    <strong className={styles.pillLabel}>{label}</strong>
    <small className={styles.pillNote}>{note}</small>
  </button>
);

type StepperProps = {
  value: number;
  min: number;
  name?: string;
  decreaseLabel?: string;
  increaseLabel?: string;
  onChange: (next: number) => void;
};

const Stepper: FC<StepperProps> = ({ value, min, name, decreaseLabel, increaseLabel, onChange }) => (
  <div className={styles.stepper}>
    <button type="button" className={styles.stepBtn} aria-label={decreaseLabel} onClick={() => onChange(Math.max(min, value - 1))}>
      {MINUS}
    </button>
    <input
      type="number"
      className={styles.stepInput}
      min={min}
      value={value}
      aria-label={name}
      onChange={(event) => onChange(toInt(event.target.value, min))}
    />
    <button type="button" className={styles.stepBtn} aria-label={increaseLabel} onClick={() => onChange(value + 1)}>
      {PLUS}
    </button>
  </div>
);

const PriceCalculator: FC<PriceCalculatorProps> = (props) => {
  const { id, className, direction, elementProps } = props;
  const currency = props.currency ?? '';

  const [tab, setTab] = useState<CalcTab>('web');
  const [typeIdx, setTypeIdx] = useState(0);
  const [techIdx, setTechIdx] = useState(0);
  const [designIdx, setDesignIdx] = useState(0);
  const [billingIdx, setBillingIdx] = useState(0);
  const [pages, setPages] = useState(1);
  const [featureOn, setFeatureOn] = useState<Record<number, boolean>>({});
  const [months, setMonths] = useState(1);
  const [qtyOverride, setQtyOverride] = useState<Record<number, number>>({});

  const webTypes = props.webTypes ?? [];
  const webTechs = props.webTechs ?? [];
  const webDesigns = props.webDesigns ?? [];
  const webFeatures = props.webFeatures ?? [];
  const webBilling = props.webBilling ?? [];
  const smmServices = props.smmServices ?? [];

  const type = webTypes[typeIdx];
  const tech = webTechs[techIdx];
  const design = webDesigns[designIdx];
  const billing = webBilling[billingIdx];

  const extraPagesPrice = (pages - 1) * toNum(props.extraPagePrice);
  const selectedFeatures = webFeatures.filter((_, index) => featureOn[index]);
  const featuresTotal = selectedFeatures.reduce((sum, feature) => sum + toNum(feature.price), 0);
  const webSubtotal = toNum(type?.price) + toNum(tech?.price) + extraPagesPrice + toNum(design?.price) + featuresTotal;
  const webDiscount = toNum(billing?.discount);
  const webFinal = Math.round(webSubtotal * (1 - webDiscount / 100));
  const webMonthly = Math.round(webFinal / 12);

  const smmLines = smmServices
    .map((service, index) => {
      const qty = qtyOverride[index] ?? toNum(service.quantity);
      return { service, index, qty, total: qty * toNum(service.price) };
    })
    .filter((line) => line.qty > 0);
  const smmMonthly = smmLines.reduce((sum, line) => sum + line.total, 0);
  const smmSubtotal = smmMonthly * months;
  let smmDiscount = 0;
  if (months >= 12) smmDiscount = 20;
  else if (months >= 6) smmDiscount = 15;
  else if (months >= 3) smmDiscount = 10;
  else if (months >= 1 && smmSubtotal > 0) smmDiscount = 5;
  const smmFinal = Math.round(smmSubtotal * (1 - smmDiscount / 100));
  const smmAverage = months > 0 ? Math.round(smmFinal / months) : 0;

  const isWeb = tab === 'web';
  const subtotal = isWeb ? webSubtotal : smmSubtotal;
  const discount = isWeb ? webDiscount : smmDiscount;
  const finalPrice = isWeb ? webFinal : smmFinal;

  const webRows: Array<SummaryRow> = [
    { name: `${props.summaryTypeLabel}: ${type?.label ?? ''}`, value: priceText(toNum(type?.price), currency) },
    { name: `${props.summaryTechLabel}: ${tech?.label ?? ''}`, value: priceText(toNum(tech?.price), currency) },
    { name: `${props.summaryPagesLabel}: ${pages} ${props.pagesUnit}`, value: priceText(extraPagesPrice, currency) },
    { name: `${props.summaryDesignLabel}: ${design?.label ?? ''}`, value: priceText(toNum(design?.price), currency) },
    ...selectedFeatures.map((feature) => ({ name: `${PLUS} ${feature.label ?? ''}`, value: priceText(toNum(feature.price), currency) })),
    { name: `${props.summaryBillingLabel}`, value: billing?.label ?? '' },
  ];
  const smmRows: Array<SummaryRow> =
    months === 0 || smmLines.length === 0
      ? [{ name: props.smmEmptyLabel ?? '', value: priceText(0, currency) }]
      : [
          { name: props.smmDurationLabel ?? '', value: `${months} ${props.monthUnit}` },
          ...smmLines.map((line) => ({
            name: `${line.service.shortName ?? ''} (\u00D7${line.qty})`,
            value: `${line.total} ${props.perMonthUnit}`,
          })),
        ];
  const rows = isWeb ? webRows : smmRows;

  const badgeText = discount > 0 ? `${discount}% ${props.discountLabel}` : props.noDiscountLabel;
  const note = isWeb
    ? billingIdx === 0
      ? `${props.webMonthlyNotePrefix} ${webMonthly} ${props.webMonthlyNoteSuffix}`
      : props.webYearlyNote
    : months > 0
      ? `${props.monthlyNoteLabel}: ${smmAverage} ${props.perMonthUnit}`
      : props.monthlyNoteZero;

  const featureText =
    selectedFeatures.length > 0
      ? selectedFeatures.map((feature) => `- ${feature.label ?? ''}`).join('\n')
      : `- ${props.orderNoFeatures}`;
  const serviceText =
    smmLines.length > 0
      ? smmLines.map((line) => `- ${line.service.shortName ?? ''}: ${line.qty} ${props.perMonthItemUnit}`).join('\n')
      : `- ${props.orderNoServices}`;
  const priceLines = `${props.orderOldPriceLabel}: ${priceText(subtotal, currency)}\n${props.orderDiscountLabel}: ${discount}%\n${props.orderFinalLabel}: ${priceText(finalPrice, currency)}`;
  const message = isWeb
    ? `${props.orderIntroWeb}\n\n${BULLET} ${props.summaryTypeLabel}: ${type?.label ?? ''}\n${BULLET} ${props.summaryTechLabel}: ${tech?.label ?? ''}\n${BULLET} ${props.summaryPagesLabel}: ${pages}\n${BULLET} ${props.summaryDesignLabel}: ${design?.label ?? ''}\n${BULLET} ${props.summaryBillingLabel}: ${billing?.label ?? ''}\n${BULLET} ${props.orderFeaturesLabel}:\n${featureText}\n\n${priceLines}`
    : `${props.orderIntroSmm}\n\n${BULLET} ${props.smmDurationLabel}: ${months} ${props.monthUnit}\n${BULLET} ${props.orderServicesLabel}:\n${serviceText}\n\n${priceLines}`;
  const orderHref = `https://wa.me/${props.whatsappNumber ?? ''}?text=${encodeURIComponent(`${message}\n\n${props.receiptWhatsappNote ?? ''}`)}`;

  const handleOrder = (event: React.MouseEvent<HTMLAnchorElement>): void => {
    try {
      downloadReceipt(event.currentTarget.ownerDocument, {
        title: props.receiptTitle ?? '',
        numberLabel: props.receiptNumberLabel ?? '',
        dateLabel: props.receiptDateLabel ?? '',
        sellerName: props.receiptSellerName ?? '',
        sellerRole: props.receiptSellerRole ?? '',
        rows,
        subtotalLabel: props.orderOldPriceLabel ?? '',
        subtotalText: priceText(subtotal, currency),
        discountLabel: props.orderDiscountLabel ?? '',
        discountText: `${discount}%`,
        totalLabel: props.orderFinalLabel ?? '',
        totalText: priceText(finalPrice, currency),
        note: note ?? '',
        footer: props.receiptFooter ?? '',
        fileName: props.receiptFileName ?? 'receipt',
      });
    } catch {
      // the chat link still opens if the receipt cannot be created
    }
  };

  const optionNote = (price: number | undefined, prefix: string): string => `${prefix}${toNum(price)} ${currency}`;

  return (
    <div id={id} dir={direction} className={clsx('price-calculator', styles.priceCalculator, styles.fallbackDirection, className)}>
      <div className={styles.switcher}>
        <button
          type="button"
          {...elementProps?.priceCalculatorTab}
          className={clsx('price-calculator-tab', styles.tab, isWeb && styles.tabActive, elementProps?.priceCalculatorTab?.className)}
          aria-pressed={isWeb}
          onClick={() => setTab('web')}
        >
          <span className={styles.tabIcon} aria-hidden="true">{WEB_ICON}</span>
          <span className={styles.tabText}>
            <span className={styles.tabTitle}>{props.tabWebTitle}</span>
            <span className={styles.tabHint}>{props.tabWebHint}</span>
          </span>
        </button>
        <button
          type="button"
          {...elementProps?.priceCalculatorTab}
          className={clsx('price-calculator-tab', styles.tab, !isWeb && styles.tabActive, elementProps?.priceCalculatorTab?.className)}
          aria-pressed={!isWeb}
          onClick={() => setTab('smm')}
        >
          <span className={styles.tabIcon} aria-hidden="true">{SMM_ICON}</span>
          <span className={styles.tabText}>
            <span className={styles.tabTitle}>{props.tabSmmTitle}</span>
            <span className={styles.tabHint}>{props.tabSmmHint}</span>
          </span>
        </button>
      </div>

      <div className={styles.layout}>
        <div className={styles.main}>
          <div hidden={!isWeb} className={styles.form}>
            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.webTypeTitle}</h3>
                <p className={styles.groupHint}>{props.webTypeHint}</p>
              </div>
              <div className={styles.pills}>
                {webTypes.map((option, index) => (
                  <Pill key={option.label ?? index} label={option.label} note={optionNote(option.price, '+')} selected={typeIdx === index} onSelect={() => setTypeIdx(index)} part={elementProps?.priceCalculatorOption} />
                ))}
              </div>
            </section>

            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.webTechTitle}</h3>
                <p className={styles.groupHint}>{props.webTechHint}</p>
              </div>
              <div className={styles.pills}>
                {webTechs.map((option, index) => (
                  <Pill key={option.label ?? index} label={option.label} note={optionNote(option.price, '')} selected={techIdx === index} onSelect={() => setTechIdx(index)} part={elementProps?.priceCalculatorOption} />
                ))}
              </div>
            </section>

            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.webPagesTitle}</h3>
                <p className={styles.groupHint}>{props.webPagesHint}</p>
              </div>
              <div className={styles.qtyRow}>
                <div className={styles.qtyInfo}>
                  <strong className={styles.qtyTitle}>{props.webPagesInfoTitle}</strong>
                  <small className={styles.qtyHint}>{props.webPagesInfoHint}</small>
                </div>
                <Stepper value={pages} min={1} name={props.webPagesTitle} decreaseLabel={props.decreaseLabel} increaseLabel={props.increaseLabel} onChange={setPages} />
              </div>
            </section>

            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.webDesignTitle}</h3>
              </div>
              <div className={styles.pills}>
                {webDesigns.map((option, index) => (
                  <Pill key={option.label ?? index} label={option.label} note={optionNote(option.price, '+')} selected={designIdx === index} onSelect={() => setDesignIdx(index)} part={elementProps?.priceCalculatorOption} />
                ))}
              </div>
            </section>

            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.webFeaturesTitle}</h3>
              </div>
              <div className={styles.checks}>
                {webFeatures.map((feature, index) => (
                  <label key={feature.label ?? index} className={clsx(styles.check, featureOn[index] && styles.checkOn)}>
                    <span className={styles.checkLeft}>
                      <input
                        type="checkbox"
                        checked={Boolean(featureOn[index])}
                        onChange={() => setFeatureOn((prev) => ({ ...prev, [index]: !prev[index] }))}
                      />
                      {feature.label}
                    </span>
                    <span className={styles.checkPrice}>{optionNote(feature.price, '+')}</span>
                  </label>
                ))}
              </div>
            </section>

            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.webBillingTitle}</h3>
              </div>
              <div className={styles.pills}>
                {webBilling.map((option, index) => (
                  <Pill key={option.label ?? index} label={option.label} note={option.note ?? ''} selected={billingIdx === index} onSelect={() => setBillingIdx(index)} part={elementProps?.priceCalculatorOption} />
                ))}
              </div>
            </section>
          </div>

          <div hidden={isWeb} className={styles.form}>
            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.smmMonthsTitle}</h3>
                <p className={styles.groupHint}>{props.smmMonthsHint}</p>
              </div>
              <div className={styles.qtyRow}>
                <div className={styles.qtyInfo}>
                  <strong className={styles.qtyTitle}>{props.smmMonthsInfoTitle}</strong>
                  <small className={styles.qtyHint}>{props.smmMonthsInfoHint}</small>
                </div>
                <Stepper value={months} min={0} name={props.smmMonthsTitle} decreaseLabel={props.decreaseLabel} increaseLabel={props.increaseLabel} onChange={setMonths} />
              </div>
            </section>

            <section className={styles.group}>
              <div className={styles.groupHead}>
                <h3 className={styles.groupTitle}>{props.smmServicesTitle}</h3>
                <p className={styles.groupHint}>{props.smmServicesHint}</p>
              </div>
              {smmServices.map((service, index) => (
                <div key={service.shortName ?? index} className={styles.qtyRow}>
                  <div className={styles.qtyInfo}>
                    <strong className={styles.qtyTitle}>{service.label}</strong>
                    <small className={styles.qtyHint}>{service.hint}</small>
                  </div>
                  <Stepper
                    value={qtyOverride[index] ?? toNum(service.quantity)}
                    min={0}
                    name={service.shortName}
                    decreaseLabel={props.decreaseLabel}
                    increaseLabel={props.increaseLabel}
                    onChange={(next) => setQtyOverride((prev) => ({ ...prev, [index]: next }))}
                  />
                </div>
              ))}
            </section>
          </div>
        </div>

        <aside
          {...elementProps?.priceCalculatorSummary}
          className={clsx('price-calculator-summary', styles.summary, elementProps?.priceCalculatorSummary?.className)}
        >
          <div className={styles.badge}>{badgeText}</div>
          <h3 className={styles.summaryTitle}>{isWeb ? props.webSummaryTitle : props.smmSummaryTitle}</h3>
          <ul className={styles.summaryList}>
            {rows.map((row, index) => (
              <li key={`${row.name}-${index}`} className={styles.summaryRow}>
                <span className={styles.summaryName}>{row.name}</span>
                <strong className={styles.summaryValue}>{row.value}</strong>
              </li>
            ))}
          </ul>
          <div className={styles.priceBox}>
            <span className={styles.oldPrice}>{priceText(subtotal, currency)}</span>
            <div
              {...elementProps?.priceCalculatorFinalPrice}
              className={clsx('price-calculator-final-price', styles.finalPrice, elementProps?.priceCalculatorFinalPrice?.className)}
            >
              {priceText(finalPrice, currency)}
            </div>
            <div className={styles.priceNote}>{note}</div>
          </div>
          <a
            {...elementProps?.priceCalculatorOrderButton}
            className={clsx('price-calculator-order-button', styles.order, elementProps?.priceCalculatorOrderButton?.className)}
            href={orderHref}
            onClick={handleOrder}
            target="_blank"
            rel="noopener noreferrer"
          >
            {props.orderLabel}
          </a>
        </aside>
      </div>
    </div>
  );
};

export default PriceCalculator;
