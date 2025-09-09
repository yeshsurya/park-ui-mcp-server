/**
 * List all available Park UI components
 */
import { cache } from '../../utils/cache.js';
import { logDebug } from '../../utils/logger.js';
/**
 * List all available Park UI components
 */
export async function listComponents(params) {
    const { category, framework = 'react' } = params;
    const cacheKey = `components_list_${category || 'all'}_${framework}`;
    try {
        // Check cache first
        const cached = cache.get(cacheKey);
        if (cached) {
            logDebug(`Returning cached components list for category: ${category || 'all'}`);
            return {
                content: [{ type: "text", text: cached }]
            };
        }
        // Generate components list
        const componentsList = generateComponentsList(category, framework);
        // Cache the result
        cache.set(cacheKey, componentsList, 15 * 60 * 1000); // 15 minutes
        return {
            content: [{ type: "text", text: componentsList }]
        };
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
}
/**
 * Generate comprehensive components list
 */
function generateComponentsList(category, framework = 'react') {
    const allComponents = getParkUIComponents();
    let filteredComponents = allComponents;
    if (category) {
        filteredComponents = allComponents.filter(comp => comp.category.toLowerCase() === category.toLowerCase());
    }
    const componentsByCategory = groupComponentsByCategory(filteredComponents);
    let output = `# Park UI Components for ${framework.charAt(0).toUpperCase() + framework.slice(1)}

Park UI provides ${allComponents.length} components built with Ark UI and Panda CSS, supporting React, Vue, and Solid frameworks.

## Installation

To install components, use the Park UI CLI:

\`\`\`bash
# Install a single component
npx @park-ui/cli components add button

# Install multiple components
npx @park-ui/cli components add button card avatar

# Install all components
npx @park-ui/cli components add --all
\`\`\`

## Available Components

`;
    // Generate sections for each category
    Object.entries(componentsByCategory).forEach(([categoryName, components]) => {
        if (components.length === 0)
            return;
        output += `### ${categoryName} (${components.length} components)\n\n`;
        components.forEach((component) => {
            output += `#### ${component.displayName}
**Command**: \`npx @park-ui/cli components add ${component.name}\`  
**Description**: ${component.description}  
**Documentation**: [${framework} docs](https://park-ui.com/${framework}/docs/components/${component.name})

`;
        });
    });
    output += `## Quick Start Examples

### Basic Setup
\`\`\`bash
# 1. Install Ark UI
npm install @ark-ui/${framework}

# 2. Install Panda preset
npm install @park-ui/panda-preset -D

# 3. Add components
npx @park-ui/cli components add button card
\`\`\`

### Usage Example
\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
${getQuickStartExample(framework)}
\`\`\`

## Categories Overview

${Object.entries(componentsByCategory).map(([categoryName, components]) => `- **${categoryName}**: ${components.length} components`).join('\n')}

## Framework Support

All components are available for:
- **React**: Full support with TypeScript
- **Vue**: Vue 3 with Composition API
- **Solid**: SolidJS with full reactivity

## Additional Resources

- [Getting Started Guide](https://park-ui.com/docs/overview/getting-started)
- [Theming Documentation](https://park-ui.com/docs/theme/customize)
- [Component Examples](https://park-ui.com/${framework}/docs/examples)
- [GitHub Repository](https://github.com/cschroeter/park-ui)

## CLI Commands

\`\`\`bash
# List available components
npx @park-ui/cli components list

# Add specific components
npx @park-ui/cli components add button input card

# Remove components
npx @park-ui/cli components remove button

# Update components
npx @park-ui/cli components update
\`\`\`

Total components available: **${allComponents.length}**
${category ? `Filtered by category "${category}": **${filteredComponents.length}** components` : ''}
`;
    return output;
}
/**
 * Get all Park UI components data
 */
function getParkUIComponents() {
    return [
        // Form Components
        { name: 'accordion', displayName: 'Accordion', category: 'Display', description: 'Collapsible content sections with expand/collapse functionality' },
        { name: 'avatar', displayName: 'Avatar', category: 'Display', description: 'User profile images with automatic fallback to initials' },
        { name: 'button', displayName: 'Button', category: 'Form', description: 'Clickable button with multiple variants and states' },
        { name: 'checkbox', displayName: 'Checkbox', category: 'Form', description: 'Boolean input control for selecting multiple options' },
        { name: 'input', displayName: 'Input', category: 'Form', description: 'Text input field with validation and various types' },
        { name: 'radio-group', displayName: 'Radio Group', category: 'Form', description: 'Single selection from a group of options' },
        { name: 'select', displayName: 'Select', category: 'Form', description: 'Dropdown selection component with search' },
        { name: 'slider', displayName: 'Slider', category: 'Form', description: 'Range input control for numeric values' },
        { name: 'switch', displayName: 'Switch', category: 'Form', description: 'Toggle control for boolean values' },
        { name: 'textarea', displayName: 'Textarea', category: 'Form', description: 'Multi-line text input with resize functionality' },
        // Navigation Components  
        { name: 'breadcrumb', displayName: 'Breadcrumb', category: 'Navigation', description: 'Navigation hierarchy showing current page location' },
        { name: 'menu', displayName: 'Menu', category: 'Navigation', description: 'Contextual action menu with keyboard navigation' },
        { name: 'pagination', displayName: 'Pagination', category: 'Navigation', description: 'Page navigation controls for large datasets' },
        { name: 'tabs', displayName: 'Tabs', category: 'Navigation', description: 'Content organization with tabbed interface' },
        // Display Components
        { name: 'alert', displayName: 'Alert', category: 'Feedback', description: 'Status messages and notifications with icons' },
        { name: 'badge', displayName: 'Badge', category: 'Display', description: 'Small status indicators and labels' },
        { name: 'card', displayName: 'Card', category: 'Display', description: 'Flexible content container with header and actions' },
        { name: 'dialog', displayName: 'Dialog', category: 'Overlay', description: 'Modal dialogs and popup windows' },
        { name: 'drawer', displayName: 'Drawer', category: 'Overlay', description: 'Slide-out panels for additional content' },
        { name: 'popover', displayName: 'Popover', category: 'Overlay', description: 'Floating content attached to trigger element' },
        { name: 'progress', displayName: 'Progress', category: 'Feedback', description: 'Loading progress indicators and bars' },
        { name: 'skeleton', displayName: 'Skeleton', category: 'Feedback', description: 'Loading placeholders for content' },
        { name: 'toast', displayName: 'Toast', category: 'Feedback', description: 'Temporary notification messages' },
        { name: 'tooltip', displayName: 'Tooltip', category: 'Overlay', description: 'Contextual information on hover or focus' },
        // Data Components
        { name: 'combobox', displayName: 'Combobox', category: 'Form', description: 'Searchable select component with filtering' },
        { name: 'table', displayName: 'Table', category: 'Display', description: 'Data table with sorting and selection' },
        { name: 'date-picker', displayName: 'Date Picker', category: 'Form', description: 'Calendar-based date selection' },
        { name: 'number-input', displayName: 'Number Input', category: 'Form', description: 'Numeric input with increment/decrement controls' },
        // Advanced Components
        { name: 'collapsible', displayName: 'Collapsible', category: 'Display', description: 'Content that can be expanded or collapsed' },
        { name: 'editable', displayName: 'Editable', category: 'Form', description: 'Inline editing with save/cancel actions' },
        { name: 'file-upload', displayName: 'File Upload', category: 'Form', description: 'Drag and drop file upload with progress' },
        { name: 'hover-card', displayName: 'Hover Card', category: 'Overlay', description: 'Rich hover content with delay controls' },
        { name: 'pin-input', displayName: 'Pin Input', category: 'Form', description: 'One-time password or PIN entry' },
        { name: 'rating', displayName: 'Rating', category: 'Form', description: 'Star rating input and display' },
        { name: 'segment-group', displayName: 'Segment Group', category: 'Form', description: 'Segmented control for single selection' },
        { name: 'splitter', displayName: 'Splitter', category: 'Layout', description: 'Resizable panel layout with drag handles' },
        { name: 'tree-view', displayName: 'Tree View', category: 'Display', description: 'Hierarchical data display with expansion' },
    ];
}
/**
 * Group components by category
 */
function groupComponentsByCategory(components) {
    return components.reduce((acc, component) => {
        const category = component.category;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(component);
        return acc;
    }, {});
}
/**
 * Generate quick start example
 */
function getQuickStartExample(framework) {
    const examples = {
        react: `import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader } from '~/components/ui/card'
import { Input } from '~/components/ui/input'

export default function App() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <h2>Welcome to Park UI</h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <Input placeholder="Enter your name" />
        <Button>Get Started</Button>
      </CardContent>
    </Card>
  )
}`,
        vue: `<template>
  <Card class="max-w-md">
    <CardHeader>
      <h2>Welcome to Park UI</h2>
    </CardHeader>
    <CardContent class="space-y-4">
      <Input placeholder="Enter your name" />
      <Button>Get Started</Button>
    </CardContent>
  </Card>
</template>

<script setup>
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
</script>`,
        solid: `import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader } from '~/components/ui/card'
import { Input } from '~/components/ui/input'

export default function App() {
  return (
    <Card class="max-w-md">
      <CardHeader>
        <h2>Welcome to Park UI</h2>
      </CardHeader>
      <CardContent class="space-y-4">
        <Input placeholder="Enter your name" />
        <Button>Get Started</Button>
      </CardContent>
    </Card>
  )
}`
    };
    return examples[framework] || examples.react;
}
