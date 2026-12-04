import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PULSAR_API: {
		description: 'Base URL of the Pulsar API (PulsarDesk/api). Downloads, changelog and status read from it.',
		schema: (v) => (v && v.trim() ? v.trim().replace(/\/$/, '') : 'https://api.pulsardesk.com')
	}
});
