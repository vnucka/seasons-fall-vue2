import vue2 from '@vitejs/plugin-vue2';
import {defineConfig} from 'vitest/config';

export default defineConfig({
	plugins: [vue2()],

	test: {
		environment: 'happy-dom',
		include:     ['tests/**/*.test.js'],
		clearMocks:  true,
	},
});
