export default {
	id: 'link-is-naked',
	evaluate: function(node) {
		const href = node.getAttribute('href');
		if (!href) {
			return undefined; // No href attribute, so not applicable
		}

		const textContent = (node.textContent || '').trim();

		// Check if the trimmed text content is the same as the href, both with protocol removed
		return textContent.replace(/https?:\/\//, "") === href.replace(/https?:\/\//, "");
	},
	metadata: {
		description: 'Checks if a link\'s text is the same as its href attribute.',
		help: 'The text of a link should be descriptive and not simply the URL.',
	},
};
