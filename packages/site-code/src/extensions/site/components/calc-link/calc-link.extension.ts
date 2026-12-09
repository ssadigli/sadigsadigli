import { extensions } from '@wix/custom-extensions'
import { LAYOUT } from '@wix/react-component-schema';
import { withEditorElementDefaults } from '@wix/react-component-utils';
import { editorElement } from './calc-link.generated';
import { defaultProps } from './calc-link.props';
import componentUrl from './component.tsx?url';
import componentPreviewUrl from './component.preview.tsx?url';

const editorElementWithDefaults = withEditorElementDefaults(
  editorElement,
  defaultProps
);

export default extensions.editorReactComponent({
  id: '97ee9633-1fc7-46f2-956f-c18c36520002',
  type: 'companionApp.CalcLink',
  displayName: "Calculator Link",
  description: "Round icon link that opens the price calculator page.",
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
