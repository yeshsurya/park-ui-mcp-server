#!/bin/bash

# Examples script for Park UI MCP Server
echo "🎯 Park UI MCP Server Examples"
echo ""

echo "1️⃣  Get Button Component (React):"
echo 'echo '\''{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "get_parkui_component", "arguments": {"componentName": "button", "framework": "react"}}}'\'' | npx park-ui-mcp-server'
echo ""

echo "2️⃣  List All Components:"  
echo 'echo '\''{"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "list_parkui_components", "arguments": {}}}'\'' | npx park-ui-mcp-server'
echo ""

echo "3️⃣  Search Form Examples:"
echo 'echo '\''{"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "search_parkui_examples", "arguments": {"query": "form validation", "framework": "vue"}}}'\'' | npx park-ui-mcp-server'  
echo ""

echo "4️⃣  Get Installation Guide:"
echo 'echo '\''{"jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": {"name": "get_parkui_installation", "arguments": {"componentName": "input", "framework": "solid"}}}'\'' | npx park-ui-mcp-server'
echo ""

echo "5️⃣  Get Documentation:"
echo 'echo '\''{"jsonrpc": "2.0", "id": 5, "method": "tools/call", "params": {"name": "get_parkui_docs", "arguments": {"topic": "theming"}}}'\'' | npx park-ui-mcp-server'
echo ""

echo "6️⃣  Get Example Pattern:"
echo 'echo '\''{"jsonrpc": "2.0", "id": 6, "method": "tools/call", "params": {"name": "get_parkui_example", "arguments": {"exampleType": "form-validation", "framework": "react"}}}'\'' | npx park-ui-mcp-server'
echo ""

echo "🚀 Run any of these commands to see Park UI MCP Server in action!"
echo ""

# Interactive mode
read -p "Would you like to run an example? (y/n): " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "Running: List Park UI Components..."
    echo '{"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "list_parkui_components", "arguments": {"framework": "react"}}}' | npx park-ui-mcp-server
fi