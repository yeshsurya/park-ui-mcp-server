/**
 * Search Park UI examples and code snippets
 */
import { cache } from '../../utils/cache.js';
import { logDebug } from '../../utils/logger.js';
/**
 * Search Park UI examples based on query
 */
export async function searchExamples(params) {
    const { query, framework } = params;
    const cacheKey = `search_examples_${query}_${framework || 'all'}`;
    try {
        // Check cache first
        const cached = cache.get(cacheKey);
        if (cached) {
            logDebug(`Returning cached search results for: ${query}`);
            return {
                content: [{ type: "text", text: cached }]
            };
        }
        // Search examples
        const searchResults = performSearch(query, framework);
        // Cache the result
        cache.set(cacheKey, searchResults, 15 * 60 * 1000); // 15 minutes
        return {
            content: [{ type: "text", text: searchResults }]
        };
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
}
/**
 * Perform search across Park UI examples
 */
function performSearch(query, framework) {
    const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 0);
    const allExamples = getAllExamples();
    // Filter examples based on search terms
    const matchingExamples = allExamples.filter(example => {
        const searchableText = [
            example.title,
            example.description,
            ...example.tags,
            ...example.components,
            example.category
        ].join(' ').toLowerCase();
        return searchTerms.some(term => searchableText.includes(term));
    });
    // Filter by framework if specified
    const filteredExamples = framework
        ? matchingExamples.filter(example => example.frameworks.includes(framework) || example.frameworks.includes('all'))
        : matchingExamples;
    // Sort by relevance (number of matching terms)
    const sortedExamples = filteredExamples.sort((a, b) => {
        const aMatches = countMatches(a, searchTerms);
        const bMatches = countMatches(b, searchTerms);
        return bMatches - aMatches;
    });
    return generateSearchResults(query, sortedExamples, framework);
}
/**
 * Count search term matches for relevance scoring
 */
function countMatches(example, searchTerms) {
    const searchableText = [
        example.title,
        example.description,
        ...example.tags,
        ...example.components,
        example.category
    ].join(' ').toLowerCase();
    return searchTerms.reduce((count, term) => {
        const matches = (searchableText.match(new RegExp(term, 'g')) || []).length;
        return count + matches;
    }, 0);
}
/**
 * Generate formatted search results
 */
function generateSearchResults(query, examples, framework) {
    if (examples.length === 0) {
        return generateNoResultsMessage(query, framework);
    }
    const frameworkText = framework ? ` for ${framework}` : '';
    let output = `# Search Results: "${query}"${frameworkText}

Found **${examples.length}** example${examples.length === 1 ? '' : 's'} matching your search.

`;
    examples.forEach((example, index) => {
        output += `## ${index + 1}. ${example.title}

**Category**: ${example.category}  
**Components**: ${example.components.join(', ')}  
**Difficulty**: ${example.difficulty}  
**Frameworks**: ${example.frameworks.join(', ')}

${example.description}

### Key Features
${example.features.map((feature) => `- ${feature}`).join('\n')}

### Code Preview
\`\`\`${getCodeLanguage(framework || example.frameworks[0])}
${example.codePreview}
\`\`\`

### Installation
\`\`\`bash
npx @park-ui/cli components add ${example.components.map((c) => c.toLowerCase()).join(' ')}
\`\`\`

**Tags**: ${example.tags.map((tag) => `\`${tag}\``).join(', ')}

---

`;
    });
    output += `## Related Searches

Try these related queries:
${generateRelatedQueries(query).map(q => `- [${q}](#)`).join('\n')}

## Need More Help?

- [Browse all examples](https://park-ui.com${framework ? `/${framework}` : ''}/docs/examples)
- [Component documentation](https://park-ui.com${framework ? `/${framework}` : ''}/docs/components)
- [Park UI GitHub](https://github.com/cschroeter/park-ui)

${examples.length >= 10 ? '\n*Showing top 10 results. Refine your search for more specific results.*' : ''}
`;
    return output;
}
/**
 * Generate no results message
 */
function generateNoResultsMessage(query, framework) {
    return `# No Results Found

Sorry, no examples found for "${query}"${framework ? ` in ${framework}` : ''}.

## Suggestions

- Try broader search terms
- Check for typos in your search
- Browse available examples by category

## Popular Example Categories

- **Form Handling**: validation, input patterns, form layouts
- **Layout Patterns**: responsive grids, dashboard layouts, navigation
- **Interactive Elements**: modals, dropdowns, tooltips, tabs
- **Data Display**: tables, cards, lists, charts
- **Theming**: custom themes, dark mode, color schemes
- **Authentication**: login forms, user profiles, permissions

## Available Components to Explore

${getPopularComponents().map(comp => `- [${comp}](https://park-ui.com${framework ? `/${framework}` : ''}/docs/components/${comp.toLowerCase()})`).join('\n')}

## Try These Search Terms

${getSearchSuggestions().map(suggestion => `- "${suggestion}"`).join('\n')}

For comprehensive documentation, visit: [Park UI Documentation](https://park-ui.com${framework ? `/${framework}` : ''}/docs)
`;
}
/**
 * Get all available examples (mock data - in real implementation, this would come from API)
 */
function getAllExamples() {
    return [
        {
            id: 'form-validation',
            title: 'Form Validation with Error Handling',
            description: 'Complete form implementation with client-side validation, error states, and submission handling.',
            category: 'Forms',
            difficulty: 'Intermediate',
            components: ['Input', 'Button', 'Card', 'Alert'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['form', 'validation', 'error-handling', 'input', 'submit'],
            features: [
                'Real-time validation',
                'Custom error messages',
                'Loading states',
                'Success feedback'
            ],
            codePreview: `<form onSubmit={handleSubmit}>
  <Input 
    type="email" 
    placeholder="Email"
    invalid={!!errors.email}
  />
  {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
  <Button type="submit" loading={isSubmitting}>
    Submit
  </Button>
</form>`
        },
        {
            id: 'responsive-dashboard',
            title: 'Responsive Dashboard Layout',
            description: 'Modern dashboard with sidebar navigation, stat cards, and responsive grid layout.',
            category: 'Layouts',
            difficulty: 'Advanced',
            components: ['Card', 'Avatar', 'Button', 'Badge', 'Progress'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['dashboard', 'layout', 'responsive', 'sidebar', 'navigation', 'stats'],
            features: [
                'Responsive grid system',
                'Collapsible sidebar',
                'Interactive stat cards',
                'Mobile-first design'
            ],
            codePreview: `<div className="grid grid-cols-12 gap-6">
  <aside className="col-span-3">
    <Navigation />
  </aside>
  <main className="col-span-9">
    <div className="grid grid-cols-3 gap-4">
      <StatCard title="Users" value="1,234" />
      <StatCard title="Revenue" value="$12,345" />
    </div>
  </main>
</div>`
        },
        {
            id: 'data-table-advanced',
            title: 'Advanced Data Table with Sorting',
            description: 'Feature-rich data table with sorting, filtering, pagination, and row selection.',
            category: 'Data Display',
            difficulty: 'Advanced',
            components: ['Table', 'Input', 'Button', 'Checkbox', 'Pagination'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['table', 'data', 'sorting', 'filtering', 'pagination', 'selection'],
            features: [
                'Column sorting',
                'Global search',
                'Row selection',
                'Pagination controls'
            ],
            codePreview: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead sortable onClick={() => handleSort('name')}>
        Name {sortField === 'name' && <SortIcon />}
      </TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    {filteredData.map(row => (
      <TableRow key={row.id} selected={selected.includes(row.id)}>
        <TableCell>{row.name}</TableCell>
      </TableRow>
    ))}
  </TableBody>
</Table>`
        },
        {
            id: 'modal-dialog-patterns',
            title: 'Modal Dialog Patterns and Best Practices',
            description: 'Various modal implementations including confirmation dialogs, forms, and multi-step wizards.',
            category: 'Overlays',
            difficulty: 'Intermediate',
            components: ['Dialog', 'Button', 'Input', 'Alert', 'Progress'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['modal', 'dialog', 'overlay', 'confirmation', 'wizard', 'accessibility'],
            features: [
                'Focus management',
                'Keyboard navigation',
                'Backdrop dismissal',
                'Animation transitions'
            ],
            codePreview: `<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm Action</DialogTitle>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline">Cancel</Button>
      <Button>Confirm</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`
        },
        {
            id: 'theme-customization',
            title: 'Custom Theme Implementation',
            description: 'Complete guide to creating and applying custom themes with Panda CSS.',
            category: 'Theming',
            difficulty: 'Intermediate',
            components: ['All components'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['theme', 'customization', 'colors', 'design-tokens', 'panda-css'],
            features: [
                'Custom color palettes',
                'Design token system',
                'Dark mode support',
                'Component variants'
            ],
            codePreview: `// panda.config.ts
createPreset({
  accentColor: 'blue',
  grayColor: 'neutral',
  borderRadius: 'md',
})

// Custom component styling
<Button css={{
  bg: 'brand.500',
  _hover: { bg: 'brand.600' }
}}>
  Themed Button
</Button>`
        },
        {
            id: 'authentication-flow',
            title: 'Complete Authentication Flow',
            description: 'Login, registration, and password reset forms with proper validation and security.',
            category: 'Authentication',
            difficulty: 'Advanced',
            components: ['Input', 'Button', 'Card', 'Alert', 'Link'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['auth', 'login', 'registration', 'password', 'security', 'validation'],
            features: [
                'Form validation',
                'Password strength checking',
                'Social login options',
                'Error handling'
            ],
            codePreview: `<Card className="auth-form">
  <CardHeader>
    <h2>Sign In</h2>
  </CardHeader>
  <CardContent>
    <form onSubmit={handleLogin}>
      <Input type="email" placeholder="Email" required />
      <Input type="password" placeholder="Password" required />
      <Button type="submit" className="w-full">
        Sign In
      </Button>
    </form>
  </CardContent>
</Card>`
        },
        {
            id: 'dark-mode-implementation',
            title: 'Dark Mode Toggle and Theme Switching',
            description: 'Implement dark mode with smooth transitions and persistent user preferences.',
            category: 'Theming',
            difficulty: 'Intermediate',
            components: ['Switch', 'Button', 'Card', 'All components'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['dark-mode', 'theme-switching', 'preferences', 'localStorage'],
            features: [
                'Theme persistence',
                'Smooth transitions',
                'System preference detection',
                'Component adaptation'
            ],
            codePreview: `const [darkMode, setDarkMode] = useState(false)

<Switch
  checked={darkMode}
  onChange={setDarkMode}
  aria-label="Toggle dark mode"
/>

<Card css={{
  bg: { base: 'white', _dark: 'gray.800' },
  color: { base: 'black', _dark: 'white' }
}}>
  Content adapts to theme
</Card>`
        },
        {
            id: 'file-upload-component',
            title: 'File Upload with Drag and Drop',
            description: 'Advanced file upload component with drag and drop, progress tracking, and file validation.',
            category: 'Forms',
            difficulty: 'Advanced',
            components: ['Input', 'Button', 'Progress', 'Alert', 'Card'],
            frameworks: ['react', 'vue', 'solid'],
            tags: ['file-upload', 'drag-drop', 'progress', 'validation', 'preview'],
            features: [
                'Drag and drop interface',
                'Upload progress tracking',
                'File type validation',
                'Image preview'
            ],
            codePreview: `<div 
  className="upload-area" 
  onDrop={handleDrop}
  onDragOver={handleDragOver}
>
  <input type="file" onChange={handleFileSelect} />
  {isUploading && (
    <Progress value={uploadProgress} max={100} />
  )}
</div>`
        }
    ];
}
/**
 * Get code language for syntax highlighting
 */
function getCodeLanguage(framework) {
    return framework === 'vue' ? 'vue' : 'tsx';
}
/**
 * Generate related search queries
 */
function generateRelatedQueries(query) {
    const queryLower = query.toLowerCase();
    const relatedQueries = [];
    if (queryLower.includes('form')) {
        relatedQueries.push('validation', 'input patterns', 'form layouts');
    }
    if (queryLower.includes('layout')) {
        relatedQueries.push('responsive design', 'grid system', 'dashboard');
    }
    if (queryLower.includes('table')) {
        relatedQueries.push('data display', 'sorting', 'pagination');
    }
    if (queryLower.includes('modal')) {
        relatedQueries.push('dialog', 'overlay', 'popup');
    }
    if (queryLower.includes('theme')) {
        relatedQueries.push('dark mode', 'customization', 'colors');
    }
    // Add some generic related terms
    relatedQueries.push('components', 'examples', 'patterns');
    return relatedQueries.slice(0, 5);
}
/**
 * Get popular components
 */
function getPopularComponents() {
    return ['Button', 'Input', 'Card', 'Dialog', 'Table', 'Select', 'Avatar', 'Badge'];
}
/**
 * Get search suggestions
 */
function getSearchSuggestions() {
    return [
        'form validation',
        'responsive layout',
        'data table',
        'modal dialog',
        'dark mode',
        'custom theme',
        'dashboard',
        'authentication'
    ];
}
