import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    // Keep the static handouts in a separately cacheable file as the UI evolves.
    rolldownOptions: {
      output: {
        codeSplitting: { groups: [{name: 'practice-materials', test: /\/src\/(extra-handouts-[ab]|group-scenarios|study-fields)\.js$/}] },
      },
    },
    license: { fileName: 'THIRD-PARTY-LICENSES.md' },
  },
})
