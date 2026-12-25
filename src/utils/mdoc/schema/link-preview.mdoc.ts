import { component } from '@astrojs/markdoc/config';

export const linkPreview = {
	render: component('./src/components/mdoc/LinkPreview.astro'),
	attributes: {
		id: {
			type: String,
			required: true,
		},
	},
};
