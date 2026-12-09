// This file is the Editor preview entry point for your component.
// Override or extend it when you need Editor-specific behavior or rendering
// (e.g. mock data, Editor-only interactions, or a different visual state).

import React from 'react';
import type { ComponentProps, FC } from 'react';
import {
  withDefaults,
  withFallbackPlaceholder,
} from '@wix/react-component-utils';
import Component from './price-calculator';
import { defaultProps } from './price-calculator.props';

const PriceCalculatorPreview: FC<ComponentProps<typeof Component>> = (props) => {
  return <Component {...props} />;
};

const PriceCalculatorPreviewWithFallback = withFallbackPlaceholder(PriceCalculatorPreview, {
  requiredDataFields: ['tabWebTitle'],
  rootClassName: 'price-calculator',
});

export default withDefaults(
  PriceCalculatorPreviewWithFallback,
  defaultProps
);
