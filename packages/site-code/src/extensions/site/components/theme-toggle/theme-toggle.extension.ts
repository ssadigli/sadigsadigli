import { extensions } from '@wix/custom-extensions'
import { LAYOUT } from '@wix/react-component-schema';
import { withEditorElementDefaults } from '@wix/react-component-utils';
import { editorElement } from './theme-toggle.generated';
import { defaultProps } from './theme-toggle.props';
import componentUrl from './component.tsx?url';
import componentPreviewUrl from './component.preview.tsx?url';

const editorElementWithDefaults = withEditorElementDefaults(
  editorElement,
  defaultProps
);

export default extensions.editorReactComponent({
  id: 'b91ad468-a7aa-4d97-8972-3db76e80ed9a',
  type: 'companionApp.ThemeToggle',
  displayName: "Theme Toggle",
  description: "Round button that switches the site between dark and light mode.",
  editorElement: {
    ...editorElementWithDefaults,
    layout: {
      resizeDirection: LAYOUT.RESIZE_DIRECTION.horizontalAndVertical,
      contentResizeDirection: LAYOUT.CONTENT_RESIZE_DIRECTION.none,
    },
  },
  installation: {
    initialSize: {
      width: {
        sizingType: LAYOUT.SIZING_TYPE.pixels,
        pixels: 40,
      },
      height: {
        sizingType: LAYOUT.SIZING_TYPE.pixels,
        pixels: 40,
      },
    },
  },
  resources: {
    client: {
      componentUrl,
    },
    editor: {
      componentUrl: componentPreviewUrl,
    },
  },
});
