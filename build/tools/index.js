/**
 * Tool definitions and handlers for the Park UI MCP server.
 *
 * Tools provide interactive functionality that AI assistants can use to
 * fetch component information, examples, and documentation from Park UI.
 */
import { z } from 'zod';
import { getComponent } from './components/get-parkui-component.js';
import { listComponents } from './components/list-parkui-components.js';
import { getExample } from './examples/get-parkui-example.js';
import { searchExamples } from './examples/search-parkui-examples.js';
import { getDocs } from './repository/get-parkui-docs.js';
import { getInstallation } from './components/get-parkui-installation.js';
/**
 * Available tools that can be called by clients
 */
export const tools = [
    {
        name: 'get_parkui_component',
        description: 'Get information and examples for a specific Park UI component',
        inputSchema: {
            type: 'object',
            properties: {
                componentName: {
                    type: 'string',
                    description: 'Name of the Park UI component (e.g., "button", "accordion", "avatar")',
                },
                framework: {
                    type: 'string',
                    enum: ['react', 'vue', 'solid'],
                    description: 'Framework to get component for (defaults to react)',
                },
            },
            required: ['componentName'],
        },
    },
    {
        name: 'list_parkui_components',
        description: 'Get all available Park UI components',
        inputSchema: {
            type: 'object',
            properties: {
                category: {
                    type: 'string',
                    description: 'Filter by category (form, navigation, display, feedback)',
                },
                framework: {
                    type: 'string',
                    enum: ['react', 'vue', 'solid'],
                    description: 'Framework to list components for (defaults to react)',
                },
            },
        },
    },
    {
        name: 'get_parkui_installation',
        description: 'Get installation instructions for Park UI components',
        inputSchema: {
            type: 'object',
            properties: {
                componentName: {
                    type: 'string',
                    description: 'Name of the component to install',
                },
                framework: {
                    type: 'string',
                    enum: ['react', 'vue', 'solid'],
                    description: 'Target framework (defaults to react)',
                },
            },
            required: ['componentName'],
        },
    },
    {
        name: 'get_parkui_example',
        description: 'Get example code for a specific Park UI component pattern',
        inputSchema: {
            type: 'object',
            properties: {
                exampleType: {
                    type: 'string',
                    description: 'Type of example (e.g., "form-validation", "custom-theme", "responsive-layout")',
                },
                framework: {
                    type: 'string',
                    enum: ['react', 'vue', 'solid'],
                    description: 'Framework for the example (defaults to react)',
                },
            },
            required: ['exampleType'],
        },
    },
    {
        name: 'search_parkui_examples',
        description: 'Search Park UI examples and code snippets',
        inputSchema: {
            type: 'object',
            properties: {
                query: {
                    type: 'string',
                    description: 'Search query for examples',
                },
                framework: {
                    type: 'string',
                    enum: ['react', 'vue', 'solid'],
                    description: 'Framework to search within (defaults to all)',
                },
            },
            required: ['query'],
        },
    },
    {
        name: 'get_parkui_docs',
        description: 'Get documentation for Park UI features and concepts',
        inputSchema: {
            type: 'object',
            properties: {
                topic: {
                    type: 'string',
                    description: 'Documentation topic (e.g., "getting-started", "theming", "panda-css")',
                },
            },
            required: ['topic'],
        },
    },
];
/**
 * Tool input validation schemas
 */
export const toolSchemas = {
    get_parkui_component: z.object({
        componentName: z.string().min(1),
        framework: z.enum(['react', 'vue', 'solid']).optional(),
    }),
    list_parkui_components: z.object({
        category: z.string().optional(),
        framework: z.enum(['react', 'vue', 'solid']).optional(),
    }),
    get_parkui_installation: z.object({
        componentName: z.string().min(1),
        framework: z.enum(['react', 'vue', 'solid']).optional(),
    }),
    get_parkui_example: z.object({
        exampleType: z.string().min(1),
        framework: z.enum(['react', 'vue', 'solid']).optional(),
    }),
    search_parkui_examples: z.object({
        query: z.string().min(1),
        framework: z.enum(['react', 'vue', 'solid']).optional(),
    }),
    get_parkui_docs: z.object({
        topic: z.string().min(1),
    }),
};
/**
 * Tool handlers that execute the actual functionality
 */
export const toolHandlers = {
    get_parkui_component: async (params) => {
        try {
            const validatedParams = toolSchemas.get_parkui_component.parse(params);
            if (!validatedParams.componentName) {
                throw new Error('componentName is required');
            }
            return await getComponent(validatedParams);
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Error getting component: ${error instanceof Error ? error.message : String(error)}`
                    }],
                isError: true
            };
        }
    },
    list_parkui_components: async (params) => {
        try {
            const validatedParams = toolSchemas.list_parkui_components.parse(params);
            return await listComponents(validatedParams);
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Error listing components: ${error instanceof Error ? error.message : String(error)}`
                    }],
                isError: true
            };
        }
    },
    get_parkui_installation: async (params) => {
        try {
            const validatedParams = toolSchemas.get_parkui_installation.parse(params);
            if (!validatedParams.componentName) {
                throw new Error('componentName is required');
            }
            return await getInstallation(validatedParams);
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Error getting installation: ${error instanceof Error ? error.message : String(error)}`
                    }],
                isError: true
            };
        }
    },
    get_parkui_example: async (params) => {
        try {
            const validatedParams = toolSchemas.get_parkui_example.parse(params);
            if (!validatedParams.exampleType) {
                throw new Error('exampleType is required');
            }
            return await getExample(validatedParams);
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Error getting example: ${error instanceof Error ? error.message : String(error)}`
                    }],
                isError: true
            };
        }
    },
    search_parkui_examples: async (params) => {
        try {
            const validatedParams = toolSchemas.search_parkui_examples.parse(params);
            if (!validatedParams.query) {
                throw new Error('query is required');
            }
            return await searchExamples(validatedParams);
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Error searching examples: ${error instanceof Error ? error.message : String(error)}`
                    }],
                isError: true
            };
        }
    },
    get_parkui_docs: async (params) => {
        try {
            const validatedParams = toolSchemas.get_parkui_docs.parse(params);
            if (!validatedParams.topic) {
                throw new Error('topic is required');
            }
            return await getDocs(validatedParams);
        }
        catch (error) {
            return {
                content: [{
                        type: "text",
                        text: `Error getting docs: ${error instanceof Error ? error.message : String(error)}`
                    }],
                isError: true
            };
        }
    },
};
