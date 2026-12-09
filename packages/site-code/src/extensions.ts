import { app } from '@wix/custom-extensions';

import priceCalculator from './extensions/site/components/price-calculator/price-calculator.extension.ts';

import themeToggle from './extensions/site/components/theme-toggle/theme-toggle.extension.ts';

import calcLink from './extensions/site/components/calc-link/calc-link.extension.ts';

export default app().use(priceCalculator).use(themeToggle).use(calcLink);
