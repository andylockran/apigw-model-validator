import oclif from 'eslint-config-oclif'

const config = [
  {ignores: ['lib/**']},
  ...oclif,
  {
    files: ['**/*.ts'],
    rules: {
      '@stylistic/padding-line-between-statements': 'off',
      '@typescript-eslint/consistent-type-definitions': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
      '@typescript-eslint/no-shadow': 'off',
      '@typescript-eslint/no-unsafe-argument': 'off',
      '@typescript-eslint/no-unsafe-assignment': 'off',
      '@typescript-eslint/no-unsafe-call': 'off',
      '@typescript-eslint/no-unsafe-member-access': 'off',
      '@typescript-eslint/no-unsafe-return': 'off',
      '@typescript-eslint/only-throw-error': 'off',
      'import-x/no-duplicates': 'off',
      'n/file-extension-in-import': 'off',
      'perfectionist/sort-classes': 'off',
      'perfectionist/sort-imports': 'off',
      'perfectionist/sort-objects': 'off',
      'prefer-destructuring': 'off',
      'prefer-object-has-own': 'off',
      'unicorn/consistent-class-member-order': 'off',
      'unicorn/prefer-at': 'off',
      'unicorn/prefer-continue': 'off',
      'unicorn/prefer-node-protocol': 'off',
    },
  },
]

export default config
