// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	server: {
		host: '127.0.0.1',
		port: 4321,
	},
	vite: {
		server: {
			allowedHosts: true,
			watch: {
				// Cursor/agent edits can miss native FSEvents; polling keeps HMR reliable.
				usePolling: true,
				interval: 300,
			},
		},
	},
});
