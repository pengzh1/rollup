module.exports = defineTest({
	description: 'keep namespace member access when a re-export resolves into an external module',
	options: {
		external: ['vue']
	}
});
