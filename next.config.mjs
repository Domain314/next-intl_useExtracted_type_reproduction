// @ts-check

import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin({
	experimental: {
		srcPath: './src',
		extract: {
			sourceLocale: 'en'
		},
		messages: {
			path: './messages',
			// Needed for t(Object) to work, as json doesn's support passing objects
			format: 'po',
			locales: ['en']
		}
	}
});

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default withNextIntl(nextConfig);
