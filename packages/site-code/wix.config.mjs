import { defineWixConfig } from '@wix/cli/config';
import { wixCodeDiagnosticsPlugin } from '@wix/wix-code-diagnostics-plugin';

export default defineWixConfig({
  config: {
    projectType: 'App',
    appId: '1228f667-896b-430a-84ed-600f7c07977c',
    projectId: 'WIX_CODE',
    codeIdentifier: 'companionApp',
  },
  plugins: [wixCodeDiagnosticsPlugin()],
});
