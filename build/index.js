#!/usr/bin/env node
/**
 * Park UI MCP Server
 *
 * A Model Context Protocol server for Park UI component library.
 * Provides AI assistants with access to Park UI components, APIs, examples, and documentation.
 * Supports React, Vue, and Solid frameworks.
 *
 * Usage:
 *   npx park-ui-mcp-server
 *   npx park-ui-mcp-server --github-api-key YOUR_TOKEN
 *   npx park-ui-mcp-server -g YOUR_TOKEN
 */
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { setupHandlers } from './handler.js';
import { axios } from './utils/axios.js';
import { logError, logInfo, logWarning } from './utils/logger.js';
/**
 * Parse command line arguments
 */
async function parseArgs() {
    const args = process.argv.slice(2);
    // Help flag
    if (args.includes('--help') || args.includes('-h')) {
        console.log(`
Park UI MCP Server

Usage:
  npx park-ui-mcp-server [options]

Options:
  --github-api-key, -g <token>    GitHub Personal Access Token for API access
  --help, -h                      Show this help message
  --version, -v                   Show version information

Examples:
  npx park-ui-mcp-server
  npx park-ui-mcp-server --github-api-key ghp_your_token_here
  npx park-ui-mcp-server -g ghp_your_token_here

Environment Variables:
  GITHUB_PERSONAL_ACCESS_TOKEN    Alternative way to provide GitHub token
  LOG_LEVEL                       Log level (debug, info, warn, error) - default: info

For more information, visit: https://park-ui.com
`);
        process.exit(0);
    }
    // Version flag
    if (args.includes('--version') || args.includes('-v')) {
        try {
            const fs = await import('fs');
            const path = await import('path');
            const { fileURLToPath } = await import('url');
            const __filename = fileURLToPath(import.meta.url);
            const __dirname = path.dirname(__filename);
            const packagePath = path.join(__dirname, '..', 'package.json');
            const packageContent = fs.readFileSync(packagePath, 'utf8');
            const packageJson = JSON.parse(packageContent);
            console.log(`park-ui-mcp-server v${packageJson.version}`);
        }
        catch (error) {
            console.log('park-ui-mcp-server v1.0.0');
        }
        process.exit(0);
    }
    // GitHub API key
    const githubApiKeyIndex = args.findIndex(arg => arg === '--github-api-key' || arg === '-g');
    let githubApiKey = null;
    if (githubApiKeyIndex !== -1 && args[githubApiKeyIndex + 1]) {
        githubApiKey = args[githubApiKeyIndex + 1];
    }
    else if (process.env.GITHUB_PERSONAL_ACCESS_TOKEN) {
        githubApiKey = process.env.GITHUB_PERSONAL_ACCESS_TOKEN;
    }
    return { githubApiKey };
}
/**
 * Main function to start the MCP server
 */
async function main() {
    try {
        logInfo('Starting Park UI MCP Server...');
        const { githubApiKey } = await parseArgs();
        // Configure GitHub API key if provided
        if (githubApiKey) {
            axios.setGitHubApiKey(githubApiKey);
            logInfo('GitHub API configured with token');
        }
        else {
            logWarning('No GitHub API key provided. Rate limited to 60 requests/hour.');
        }
        // Initialize the MCP server with metadata and capabilities
        const server = new Server({
            name: "park-ui-mcp-server",
            version: "1.0.0",
        }, {
            capabilities: {
                resources: {
                    "get_parkui_components": {
                        description: "List of available Park UI components and APIs",
                        uri: "resource:get_parkui_components",
                        contentType: "text/plain"
                    }
                },
                prompts: {
                    "component_usage": {
                        description: "Get usage examples for a specific Park UI component",
                        arguments: {
                            componentName: {
                                type: "string",
                                description: "Name of the Park UI component to get usage for"
                            },
                            framework: {
                                type: "string",
                                description: "Framework (react, vue, solid)"
                            }
                        }
                    },
                    "installation_guide": {
                        description: "Get installation guide for Park UI components",
                        arguments: {
                            framework: {
                                type: "string",
                                description: "Target framework (react, vue, solid)"
                            }
                        }
                    },
                    "theming_tutorial": {
                        description: "Get theming and customization tutorial for Park UI",
                        arguments: {
                            topic: {
                                type: "string",
                                description: "Theming topic (colors, typography, radius, etc.)"
                            }
                        }
                    }
                },
                tools: {
                    "get_parkui_component": {
                        description: "Get information and examples for a specific Park UI component",
                        inputSchema: {
                            type: "object",
                            properties: {
                                componentName: {
                                    type: "string",
                                    description: "Name of the Park UI component (e.g., 'button', 'accordion', 'avatar')"
                                },
                                framework: {
                                    type: "string",
                                    enum: ["react", "vue", "solid"],
                                    description: "Framework to get component for"
                                }
                            },
                            required: ["componentName"]
                        }
                    },
                    "list_parkui_components": {
                        description: "Get all available Park UI components",
                        inputSchema: {
                            type: "object",
                            properties: {
                                category: {
                                    type: "string",
                                    description: "Filter by category (form, navigation, display, feedback)"
                                },
                                framework: {
                                    type: "string",
                                    enum: ["react", "vue", "solid"],
                                    description: "Framework to list components for"
                                }
                            }
                        }
                    },
                    "get_parkui_installation": {
                        description: "Get installation instructions for Park UI components",
                        inputSchema: {
                            type: "object",
                            properties: {
                                componentName: {
                                    type: "string",
                                    description: "Name of the component to install"
                                },
                                framework: {
                                    type: "string",
                                    enum: ["react", "vue", "solid"],
                                    description: "Target framework"
                                }
                            },
                            required: ["componentName"]
                        }
                    },
                    "get_parkui_docs": {
                        description: "Get documentation for Park UI features and concepts",
                        inputSchema: {
                            type: "object",
                            properties: {
                                topic: {
                                    type: "string",
                                    description: "Documentation topic (e.g., 'getting-started', 'theming', 'panda-css')"
                                }
                            },
                            required: ["topic"]
                        }
                    },
                    "search_parkui_examples": {
                        description: "Search Park UI examples and code snippets",
                        inputSchema: {
                            type: "object",
                            properties: {
                                query: {
                                    type: "string",
                                    description: "Search query for examples"
                                },
                                framework: {
                                    type: "string",
                                    enum: ["react", "vue", "solid"],
                                    description: "Framework to search within"
                                }
                            },
                            required: ["query"]
                        }
                    }
                }
            }
        });
        // Set up request handlers and register components
        setupHandlers(server);
        // Start server using stdio transport
        const transport = new StdioServerTransport();
        logInfo('Transport initialized: stdio');
        await server.connect(transport);
        logInfo('Server started successfully');
    }
    catch (error) {
        logError('Failed to start server', error);
        process.exit(1);
    }
}
// Start the server
main().catch((error) => {
    logError('Unhandled startup error', error);
    process.exit(1);
});
