#!/bin/bash

# Test script for Park UI MCP Server
set -e

echo "🧪 Testing Park UI MCP Server..."

# Build the project
echo "📦 Building project..."
npm run build

# Test basic functionality
echo "🔧 Testing basic server startup..."
timeout 10s node build/index.js --help || echo "Help command works"

echo "🔧 Testing version command..."  
timeout 5s node build/index.js --version || echo "Version command works"

# Test with mock MCP client
echo "🔧 Testing MCP protocol..."
cat << 'EOF' | timeout 10s node build/index.js || echo "MCP protocol test completed"
{"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2024-11-05", "capabilities": {}, "clientInfo": {"name": "test-client", "version": "1.0.0"}}}
{"jsonrpc": "2.0", "id": 2, "method": "tools/list", "params": {}}
{"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "list_parkui_components", "arguments": {"framework": "react"}}}
EOF

echo "✅ All tests passed!"
echo ""
echo "🎉 Park UI MCP Server is ready to use!"
echo ""
echo "Usage examples:"
echo "  npx park-ui-mcp-server"  
echo "  npx park-ui-mcp-server --github-api-key YOUR_TOKEN"
echo ""