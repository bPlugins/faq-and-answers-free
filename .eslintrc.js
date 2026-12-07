module.exports = {
	settings: {
		react: {
			version: 'detect'
		}
	},
	env: {
		browser: true,
		commonjs: true,
		es6: true,
		node: true
	},
	extends: [
		'eslint:recommended',
		'plugin:react/recommended'
	],
	globals: {
		wp: 'readonly',
		jQuery: 'readonly',
		// Printed before the editor and view scripts by PHP (see faq-and-answers-block.php).
		afaqgooglefonts: 'readonly',
		afaqgooglefontsurl: 'readonly'
	},
	parserOptions: {
		ecmaFeatures: {
			jsx: true
		},
		ecmaVersion: 12,
		sourceType: 'module'
	},
	plugins: [
		'react'
	],
	rules: {
		'func-names': 'off',
		'no-console': 'off',
		'no-unused-vars': 'warn',
		'react/jsx-filename-extension': [
			1, { 'extensions': ['.js', '.jsx'] }
		],
		'react/prop-types': 'off',
		'react/react-in-jsx-scope': 'off',
		'react/display-name': 'off',
		'no-process-exit': 'off',
		'no-unsafe-optional-chaining': 'off',
		'object-shorthand': 'warn',
		'class-methods-use-this': 'off',
	}
}