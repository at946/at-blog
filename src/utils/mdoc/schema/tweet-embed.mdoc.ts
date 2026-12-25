import { component } from '@astrojs/markdoc/config';

export const tweetEmbed = {
	render: component('./src/components/mdoc/TweetEmbed.astro'),
	attributes: {
		id: {
			type: String,
			required: true,
		},
	},
};
