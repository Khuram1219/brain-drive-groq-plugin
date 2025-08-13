import React from "react";
import ComponentGroqKeys from "./ComponentGroqKeys";
import { ComponentGroqKeysProps } from "./types";

// Export the main component
export default ComponentGroqKeys;

// Export types for external use
export type { ComponentGroqKeysProps };

// Export a factory function for dynamic loading
export const createGroqKeysComponent = (props: ComponentGroqKeysProps) => {
	return React.createElement(ComponentGroqKeys, props);
};

// Export a default configuration
export const defaultGroqConfig = {
	title: "Groq API Keys",
	description: "Manage your Groq API keys securely",
	config: {
		showAdvancedOptions: false,
		enableKeyValidation: true,
	},
};

// Export component metadata
export const componentMetadata = {
	name: "ComponentGroqKeys",
	displayName: "Groq API Keys",
	description: "Configure Groq API key for accessing Groq's fast AI models",
	version: "1.0.0",
	category: "AI Settings",
	icon: "Key",
	tags: ["groq", "ai-models", "api-keys", "ai-settings"],
	author: "BrainDrive",
	compatibility: "1.0.0",
	requiredServices: ["api", "theme", "settings"],
	optionalServices: ["event", "pageContext"],
	configFields: {
		title: {
			type: "text",
			description: "Component title",
			default: "Groq API Keys",
		},
		description: {
			type: "text",
			description: "Component description",
			default: "Manage your Groq API keys securely",
		},
		showAdvancedOptions: {
			type: "boolean",
			description: "Show advanced configuration options",
			default: false,
		},
		enableKeyValidation: {
			type: "boolean",
			description: "Enable API key validation on save",
			default: true,
		},
	},
};
