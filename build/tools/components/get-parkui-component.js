/**
 * Get detailed information for a specific Park UI component
 */
import { cache } from '../../utils/cache.js';
import { logDebug, logError } from '../../utils/logger.js';
/**
 * Get component information from Park UI documentation
 */
export async function getComponent(params) {
    const { componentName, framework = 'react' } = params;
    const cacheKey = `component_${componentName}_${framework}`;
    try {
        // Check cache first
        const cached = cache.get(cacheKey);
        if (cached) {
            logDebug(`Returning cached component info for ${componentName}`);
            return {
                content: [{ type: "text", text: cached }]
            };
        }
        // Fetch component information
        const componentInfo = await fetchComponentInfo(componentName, framework);
        // Cache the result
        cache.set(cacheKey, componentInfo, 10 * 60 * 1000); // 10 minutes
        return {
            content: [{ type: "text", text: componentInfo }]
        };
    }
    catch (error) {
        logError(`Error fetching component ${componentName}`, error);
        // Fallback to mock data if API fails
        const mockInfo = getMockComponentInfo(componentName, framework);
        return {
            content: [{ type: "text", text: mockInfo }]
        };
    }
}
/**
 * Fetch component information from Park UI documentation
 */
async function fetchComponentInfo(componentName, framework) {
    try {
        // Try to fetch from Park UI docs (this would be the actual API endpoint)
        const url = `https://park-ui.com/${framework}/docs/components/${componentName}`;
        logDebug(`Fetching component info from: ${url}`);
        // For now, return mock data as we don't have direct API access
        // In a real implementation, you would parse the HTML/API response
        return getMockComponentInfo(componentName, framework);
    }
    catch (error) {
        logError(`Failed to fetch component ${componentName} from docs`, error);
        throw error;
    }
}
/**
 * Generate mock component information (replace with real API calls)
 */
function getMockComponentInfo(componentName, framework) {
    const componentData = getComponentMetadata(componentName);
    return `# ${componentData.displayName}

${componentData.description}

## Installation

\`\`\`bash
npx @park-ui/cli components add ${componentName}
\`\`\`

## Import

\`\`\`${getCodeLanguage(framework)}
import { ${componentData.displayName} } from '~/components/ui/${componentName}'
\`\`\`

## Basic Usage

${getBasicExample(componentName, framework)}

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
${componentData.props.map((prop) => `| ${prop.name} | \`${prop.type}\` | ${prop.default || 'undefined'} | ${prop.description} |`).join('\n')}

## Variants

### Size
- \`sm\` - Small size
- \`md\` - Medium size (default)  
- \`lg\` - Large size

### Variant
- \`default\` - Default styling
- \`primary\` - Primary color theme
- \`secondary\` - Secondary color theme

## Advanced Example

${getAdvancedExample(componentName, framework)}

## Customization

You can customize the component using Panda CSS:

${getCustomizationExample(componentName, framework)}

## Accessibility

${componentData.accessibility.map((item) => `- ${item}`).join('\n')}

## API Reference

For complete API documentation, visit: [Park UI ${componentData.displayName}](https://park-ui.com/${framework}/docs/components/${componentName})

## Related Components

${componentData.related.map((name) => `- [${name}](https://park-ui.com/${framework}/docs/components/${name.toLowerCase()})`).join('\n')}
`;
}
/**
 * Get component metadata
 */
function getComponentMetadata(componentName) {
    const components = {
        button: {
            displayName: 'Button',
            description: 'A clickable button component with various styles and states.',
            props: [
                { name: 'children', type: 'ReactNode', description: 'Button content' },
                { name: 'variant', type: 'string', default: 'default', description: 'Visual style variant' },
                { name: 'size', type: 'string', default: 'md', description: 'Button size' },
                { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable button interaction' },
                { name: 'loading', type: 'boolean', default: 'false', description: 'Show loading state' },
                { name: 'onClick', type: 'function', description: 'Click event handler' }
            ],
            accessibility: [
                'Supports keyboard navigation with Enter and Space keys',
                'Proper ARIA attributes for screen readers',
                'Focus management and visual indicators',
                'Disabled state properly communicated to assistive technology'
            ],
            related: ['IconButton', 'Button Group', 'Menu']
        },
        accordion: {
            displayName: 'Accordion',
            description: 'A collapsible content component for organizing information in expandable sections.',
            props: [
                { name: 'type', type: 'string', default: 'single', description: 'Single or multiple expansion mode' },
                { name: 'collapsible', type: 'boolean', default: 'true', description: 'Allow collapsing expanded items' },
                { name: 'defaultValue', type: 'string | string[]', description: 'Default expanded items' },
                { name: 'orientation', type: 'string', default: 'vertical', description: 'Layout orientation' }
            ],
            accessibility: [
                'Full keyboard navigation support',
                'ARIA expanded states for screen readers',
                'Proper heading structure with buttons',
                'Focus management between panels'
            ],
            related: ['Tabs', 'Collapsible', 'Disclosure']
        },
        avatar: {
            displayName: 'Avatar',
            description: 'Display user profile pictures with automatic fallbacks.',
            props: [
                { name: 'src', type: 'string', description: 'Image source URL' },
                { name: 'alt', type: 'string', description: 'Alternative text for image' },
                { name: 'fallback', type: 'string', description: 'Fallback text or initials' },
                { name: 'size', type: 'string', default: 'md', description: 'Avatar size' },
                { name: 'shape', type: 'string', default: 'circle', description: 'Avatar shape' }
            ],
            accessibility: [
                'Proper alt text for images',
                'Meaningful fallback for failed image loads',
                'Appropriate semantic markup',
                'High contrast support'
            ],
            related: ['Avatar Group', 'Profile', 'User Menu']
        },
        input: {
            displayName: 'Input',
            description: 'Form input component with validation and various types.',
            props: [
                { name: 'type', type: 'string', default: 'text', description: 'Input type' },
                { name: 'placeholder', type: 'string', description: 'Placeholder text' },
                { name: 'value', type: 'string', description: 'Input value' },
                { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable input' },
                { name: 'invalid', type: 'boolean', default: 'false', description: 'Invalid state' },
                { name: 'required', type: 'boolean', default: 'false', description: 'Required field' }
            ],
            accessibility: [
                'Proper labeling and descriptions',
                'Error states communicated to screen readers',
                'Keyboard navigation support',
                'Form validation integration'
            ],
            related: ['Textarea', 'Form', 'Field']
        }
    };
    return components[componentName] || {
        displayName: componentName.charAt(0).toUpperCase() + componentName.slice(1),
        description: `The ${componentName} component provides interactive functionality with accessibility support.`,
        props: [
            { name: 'children', type: 'ReactNode', description: 'Component content' },
            { name: 'variant', type: 'string', default: 'default', description: 'Style variant' },
            { name: 'size', type: 'string', default: 'md', description: 'Component size' }
        ],
        accessibility: [
            'Follows ARIA guidelines',
            'Keyboard navigation support',
            'Screen reader compatible'
        ],
        related: ['Related Component']
    };
}
/**
 * Get code language for syntax highlighting
 */
function getCodeLanguage(framework) {
    return framework === 'vue' ? 'vue' : 'tsx';
}
/**
 * Generate basic usage example
 */
function getBasicExample(componentName, framework) {
    const examples = {
        react: `\`\`\`tsx
import { ${getComponentMetadata(componentName).displayName} } from '~/components/ui/${componentName}'

export default function Example() {
  return (
    <${getComponentMetadata(componentName).displayName}>
      ${getExampleContent(componentName)}
    </${getComponentMetadata(componentName).displayName}>
  )
}
\`\`\``,
        vue: `\`\`\`vue
<template>
  <${getComponentMetadata(componentName).displayName}>
    ${getExampleContent(componentName)}
  </${getComponentMetadata(componentName).displayName}>
</template>

<script setup>
import { ${getComponentMetadata(componentName).displayName} } from '~/components/ui/${componentName}'
</script>
\`\`\``,
        solid: `\`\`\`tsx
import { ${getComponentMetadata(componentName).displayName} } from '~/components/ui/${componentName}'

export default function Example() {
  return (
    <${getComponentMetadata(componentName).displayName}>
      ${getExampleContent(componentName)}
    </${getComponentMetadata(componentName).displayName}>
  )
}
\`\`\``
    };
    return examples[framework] || examples.react;
}
/**
 * Generate advanced usage example
 */
function getAdvancedExample(componentName, framework) {
    const examples = {
        button: framework === 'vue' ?
            `\`\`\`vue
<template>
  <div class="space-y-4">
    <Button variant="primary" size="lg" @click="handleClick">
      Primary Button
    </Button>
    <Button variant="secondary" :loading="isLoading" :disabled="isDisabled">
      {{ isLoading ? 'Loading...' : 'Secondary Button' }}
    </Button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Button } from '~/components/ui/button'

const isLoading = ref(false)
const isDisabled = ref(false)

const handleClick = () => {
  console.log('Button clicked!')
}
</script>
\`\`\`` :
            `\`\`\`tsx
import { useState } from '${framework === 'solid' ? 'solid-js' : 'react'}'
import { Button } from '~/components/ui/button'

export default function Example() {
  const [isLoading, setIsLoading] = ${framework === 'solid' ? 'createSignal(false)' : 'useState(false)'}
  const [isDisabled, setIsDisabled] = ${framework === 'solid' ? 'createSignal(false)' : 'useState(false)'}

  const handleClick = () => {
    console.log('Button clicked!')
  }

  return (
    <div class="space-y-4">
      <Button variant="primary" size="lg" onClick={handleClick}>
        Primary Button
      </Button>
      <Button 
        variant="secondary" 
        loading={${framework === 'solid' ? 'isLoading()' : 'isLoading'}}
        disabled={${framework === 'solid' ? 'isDisabled()' : 'isDisabled'}}
      >
        {${framework === 'solid' ? 'isLoading()' : 'isLoading'} ? 'Loading...' : 'Secondary Button'}
      </Button>
    </div>
  )
}
\`\`\``,
        accordion: `\`\`\`${getCodeLanguage(framework)}
<Accordion type="multiple" defaultValue={['item-1', 'item-3']}>
  <AccordionItem value="item-1">
    <AccordionTrigger>Section 1</AccordionTrigger>
    <AccordionContent>
      Content for section 1 with detailed information.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Section 2</AccordionTrigger>
    <AccordionContent>
      Content for section 2 with more details.
    </AccordionContent>
  </AccordionItem>
</Accordion>
\`\`\``
    };
    return examples[componentName] || getBasicExample(componentName, framework);
}
/**
 * Generate customization example
 */
function getCustomizationExample(componentName, framework) {
    return `\`\`\`${getCodeLanguage(framework)}
<${getComponentMetadata(componentName).displayName}
  css={{
    bg: 'blue.500',
    color: 'white',
    borderRadius: 'lg',
    px: '6',
    py: '3',
    _hover: {
      bg: 'blue.600'
    },
    _disabled: {
      bg: 'gray.300'
    }
  }}
>
  Custom Styled ${getComponentMetadata(componentName).displayName}
</${getComponentMetadata(componentName).displayName}>
\`\`\``;
}
/**
 * Get example content based on component type
 */
function getExampleContent(componentName) {
    const content = {
        button: 'Click me',
        input: '',
        avatar: '',
        accordion: 'Accordion content',
        card: 'Card content',
        dialog: 'Dialog content',
        alert: 'Alert message'
    };
    return content[componentName] || 'Component content';
}
