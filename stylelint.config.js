import stylistic, { defineStylistic, rules as stylisticRules } from '@stylistic/stylelint-config';


/** @type {import('stylelint').Config} */
export default {
  ...stylistic,
  ignoreFiles: ['.nuxt/**', '.output/**', 'dist/**', 'node_modules/**'],
  rules: {
    ...stylistic.rules,
    ...defineStylistic({
      rules: {
        ...stylisticRules,
        'string-quotes': 'single',
        // One declaration per line, braces always on their own lines.
        'block-opening-brace-newline-after': 'always',
        'block-closing-brace-newline-before': 'always',
        'declaration-block-semicolon-newline-after': 'always',
        'declaration-block-single-line-max-declarations': 0,
      },
    }),
    'rule-empty-line-before': ['always-multi-line', {
      except: ['first-nested'],
      ignore: ['after-comment'],
    }],
    'at-rule-empty-line-before': ['always', {
      except: ['first-nested', 'blockless-after-same-name-blockless'],
      ignore: ['after-comment'],
    }],
  },
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],
};
