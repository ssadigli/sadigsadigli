/**
 * THIS FILE IS AUTO-GENERATED — DO NOT EDIT.
 * It contains the `editorElement` portion of the manifest, automatically derived from your component's
 * source code, prop types, and CSS rules.
 * Update your source code and run `npx wix build && npx wix generate manifest` to regenerate it.
 * If you need to override specific manifest values (sizing, layout, etc.),
 * you can do so in theme-toggle.extension.ts.
 */

import type { EditorElement } from '@wix/react-component-schema';

export const editorElement = {
  "selector": ".theme-toggle",
  "displayName": "Theme Toggle",
  "data": {
    "direction": {
      "displayName": "Direction",
      "dataType": "direction"
    },
    "lightLabel": {
      "displayName": "Light Label",
      "dataType": "text",
      "text": {}
    },
    "darkLabel": {
      "displayName": "Dark Label",
      "dataType": "text",
      "text": {}
    }
  },
  "elements": {},
  "cssProperties": {
    "background": {
      "defaultValue": "var(--wst-shade-1-color)"
    },
    "borderTop": {
      "defaultValue": "1px solid var(--wst-shade-2-color)"
    },
    "borderBottom": {
      "defaultValue": "1px solid var(--wst-shade-2-color)"
    },
    "borderInlineStart": {
      "defaultValue": "1px solid var(--wst-shade-2-color)"
    },
    "borderInlineEnd": {
      "defaultValue": "1px solid var(--wst-shade-2-color)"
    },
    "paddingTop": {
      "defaultValue": "0"
    },
    "paddingBottom": {
      "defaultValue": "0"
    },
    "paddingInlineStart": {
      "defaultValue": "0"
    },
    "paddingInlineEnd": {
      "defaultValue": "0"
    },
    "borderStartStartRadius": {
      "defaultValue": "50%"
    },
    "borderStartEndRadius": {
      "defaultValue": "50%"
    },
    "borderEndStartRadius": {
      "defaultValue": "50%"
    },
    "borderEndEndRadius": {
      "defaultValue": "50%"
    },
    "boxShadow": {},
    "overflow": {},
    "mixBlendMode": {
      "defaultValue": "normal"
    },
    "font": {},
    "lineHeight": {
      "defaultValue": "1"
    },
    "letterSpacing": {},
    "textDecorationLine": {},
    "textTransform": {},
    "textAlign": {},
    "textShadow": {},
    "color": {
      "defaultValue": "var(--wst-base-2-color)"
    }
  },
  "cssCustomProperties": {},
  "states": {
    "hover": {
      "displayName": "Hover",
      "className": "theme-toggle--hover",
      "pseudoClass": "hover"
    }
  }
} as EditorElement;
