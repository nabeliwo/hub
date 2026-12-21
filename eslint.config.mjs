import nextCoreWebVitals from 'eslint-config-next/core-web-vitals'
import nextTypescript from 'eslint-config-next/typescript'
import prettier from 'eslint-config-prettier/flat'
import jsxA11y from 'eslint-plugin-jsx-a11y'

const config = [
  ...nextCoreWebVitals,
  ...nextTypescript,

  // jsx-a11y プラグインは eslint-config-next が登録済みで、flatConfigs.recommended を
  // そのまま積むと同名プラグインの二重登録でエラーになるため、ルールだけを取り込む
  { rules: jsxA11y.flatConfigs.recommended.rules },

  prettier,

  {
    rules: {
      'object-shorthand': 'error',
      '@typescript-eslint/consistent-type-imports': [
        'error',
        {
          prefer: 'type-imports',
          fixStyle: 'separate-type-imports',
        },
      ],
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          vars: 'all',
          varsIgnorePattern: '^_',
          args: 'after-used',
          argsIgnorePattern: '^_',
        },
      ],
      'import/no-duplicates': 'error',
      'import/no-useless-path-segments': 'error',
      'import/order': [
        'error',
        {
          groups: ['builtin', 'external', 'parent', 'sibling', 'index', 'object', 'type'],
          pathGroups: [
            {
              pattern: '@/**',
              group: 'parent',
              position: 'before',
            },
          ],
          alphabetize: {
            order: 'asc',
          },
          'newlines-between': 'always',
        },
      ],
      '@next/next/no-img-element': 'off',
      'react/jsx-curly-brace-presence': 'error',
      'react/self-closing-comp': [
        'error',
        {
          component: true,
          html: false,
        },
      ],
    },
  },

  {
    ignores: ['dist/', 'public/'],
  },
]

export default config
