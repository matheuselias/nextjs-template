// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from 'eslint-plugin-storybook'

import globals from 'globals'
import pluginJs from '@eslint/js'
import tseslint from 'typescript-eslint'
import pluginReact from 'eslint-plugin-react'
import eslintPluginUnicorn from 'eslint-plugin-unicorn'
import tailwind from 'eslint-plugin-tailwindcss'
import { FlatCompat } from '@eslint/eslintrc'

const compat = new FlatCompat({
  // import.meta.dirname is available after Node.js v20.11.0
  baseDirectory: import.meta.dirname
})

/** @type {import('eslint').Linter.Config[]} */
const config = [
  {
    ignores: [
      'coverage/**',
      '.next/**',
      'public/**',
      'next.config.js',
      'postcss.config.js',
      'generators/**',
      'next-env.d.ts'
    ]
  },
  { files: ['**/*.{js,mjs,cjs,ts,jsx,tsx}'] },
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, React: true }
    }
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  pluginReact.configs.flat.recommended,
  eslintPluginUnicorn.configs['recommended'],
  ...tailwind.configs['flat/recommended'],
  ...compat.config({
    extends: ['next'],
    settings: {
      next: {
        rootDir: '.'
      }
    }
  }),
  ...compat.config({
    extends: ['plugin:drizzle/all']
  }),
  {
    rules: {
      'react/react-in-jsx-scope': 'off',
      'tailwindcss/no-custom-classname': 'off',
      '@typescript-eslint/no-unused-vars': [
        'error', // or "error"
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_'
        }
      ],
      'unicorn/prevent-abbreviations': 'off'
    }
  },
  {
    files: ['**/*.{jsx,tsx,ts,js}'],
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',
      'react/prop-types': 'off',
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      'unicorn/prefer-module': 'off',
      'no-console': 'warn'
    }
  },
  ...storybook.configs['flat/recommended']
]
export default config
