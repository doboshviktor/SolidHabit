import { defineConfig } from "cypress";
import codeCoverageTask from '@cypress/code-coverage/task';
import { createInstrumenter } from 'istanbul-lib-instrument';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    setupNodeEvents() {
    },
  },

  component: {
    setupNodeEvents(on, config) {
      codeCoverageTask(on, config);
      return config;
    },
    devServer: {
      framework: "react",
      bundler: "vite",
      viteConfig: {
        plugins: [{
          name: 'component-coverage',
          enforce: 'pre',
          transform: { order: 'pre', handler(code, id) {
            if (!id.replaceAll('\\\\', '/').includes('/src/components/') || !id.endsWith('.jsx')) return;
            const instrumenter = createInstrumenter({ esModules: true, parserPlugins: ['jsx'] });
            return { code: instrumenter.instrumentSync(code, id), map: null };
          } },
        }],
      },
    },
  },
});
