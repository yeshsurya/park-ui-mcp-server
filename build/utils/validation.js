import { z } from 'zod';
import { logWarning } from './logger.js';
// Common validation schemas
const stringSchema = z.string().min(1).max(1000);
const optionalStringSchema = z.string().optional();
const methodSchemas = {
    get_parkui_component: z.object({
        componentName: stringSchema,
        framework: z.enum(['react', 'vue', 'solid']).optional()
    }),
    list_parkui_components: z.object({
        category: optionalStringSchema,
        framework: z.enum(['react', 'vue', 'solid']).optional()
    }),
    get_parkui_example: z.object({
        exampleType: stringSchema,
        framework: z.enum(['react', 'vue', 'solid']).optional()
    }),
    search_parkui_examples: z.object({
        query: stringSchema,
        framework: z.enum(['react', 'vue', 'solid']).optional()
    }),
    get_parkui_docs: z.object({
        topic: stringSchema
    }),
    get_parkui_installation: z.object({
        componentName: stringSchema,
        framework: z.enum(['react', 'vue', 'solid']).optional()
    }),
    list_resources: z.object({}),
    list_resource_templates: z.object({}),
    list_tools: z.object({}),
    list_prompts: z.object({}),
    read_resource: z.object({
        uri: stringSchema
    }),
    get_prompt: z.object({
        name: stringSchema,
        arguments: z.any().optional()
    }),
    call_tool: z.object({
        name: stringSchema,
        arguments: z.any().optional()
    })
};
export function validateAndSanitizeParams(method, params) {
    const schema = methodSchemas[method];
    if (!schema) {
        logWarning(`No validation schema found for method: ${method}`);
        return params || {};
    }
    try {
        return schema.parse(params || {});
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            const errorMessage = `Validation failed for ${method}: ${error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')}`;
            throw new Error(errorMessage);
        }
        throw error;
    }
}
export function sanitizeString(input) {
    return input
        .replace(/<script[^>]*>.*?<\/script>/gi, '')
        .replace(/<[^>]*>/g, '')
        .trim()
        .substring(0, 1000);
}
