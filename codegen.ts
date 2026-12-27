import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: process.env['SCHEMA_PATH'] ?? '../countries-flags-backend/src/schema/schema.graphql',
  documents: ['src/app/**/*.ts', '!src/app/graphql/generated/**'],
  pluckConfig: { modules: [{ name: './generated', identifier: 'graphql' }] },
  generates: {
    'src/app/graphql/generated/': {
      preset: 'client',
      presetConfig: { fragmentMasking: false },
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
        scalars: { ID: 'string' },
      },
    },
  },
  ignoreNoDocuments: false,
};

export default config;
