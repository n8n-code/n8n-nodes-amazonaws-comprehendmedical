import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsComprehendmedical implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'amazonaws-comprehendmedical',
		name: 'N8nDevAmazonawsComprehendmedical',
		icon: { light: 'file:./amazonaws-comprehendmedical.png', dark: 'file:./amazonaws-comprehendmedical.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Comprehend Medical; extracts structured information from unstructured clinical text. Use these actions to gain insight in your documents',
		defaults: { name: 'amazonaws-comprehendmedical' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsComprehendmedicalApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
