# MCP Smart Help

An intelligent documentation assistant for Claude that suggests relevant documents based on current work context.

## Overview

Smart Help analyzes what you're working on and suggests the most relevant documentation, saving time and improving effectiveness. It uses:
- Context analysis to understand your current task
- Intent inference (debug, create, learn, etc.)
- Relevance scoring based on keywords and patterns
- Tool usage patterns to refine suggestions

## Installation

```bash
cd /Users/bard/Code/mcp-smart-help
npm install
npm run build
```

## Configuration

Add to your Claude Desktop configuration:

```json
{
  "mcpServers": {
    "smart-help": {
      "command": "node",
      "args": ["/Users/bard/Code/mcp-smart-help/dist/index.js"]
    }
  }
}
```

## Usage

### Get Documentation Suggestions

```javascript
// Basic usage
smart_help({
  context: "I'm debugging the ELVIS task delegation system"
})

// With specific intent
smart_help({
  context: "Creating a new MCP tool for file management",
  intent: "create"
})

// With recent tools context
smart_help({
  context: "Fixing the brain execution server",
  intent: "debug",
  recentTools: ["brain:brain_execute", "filesystem:read_file"]
})

// Limit suggestions
smart_help({
  context: "Understanding how Mercury heat maps work",
  limit: 5
})
```

### Provide Feedback (Future Learning)

```javascript
smart_help_learn({
  suggestion: "ELVIS Troubleshooting Guide",
  wasHelpful: true,
  context: "debugging task delegation"
})
```

### Check System Status

```javascript
smart_help_status()
```

## How It Works

1. **Context Analysis**
   - Extracts keywords from your description
   - Identifies patterns in your work
   - Considers recent tool usage

2. **Intent Inference**
   - Detects what you're trying to do:
     - `debug` - Fixing problems
     - `create` - Building new things
     - `understand` - Learning how things work
     - `maintain` - Updating documentation
     - `fix` - Resolving specific issues

3. **Relevance Scoring**
   - Matches keywords with document metadata
   - Weights documents by type and intent
   - Considers relationships between documents

4. **Smart Suggestions**
   - Returns top 3 most relevant documents
   - Provides load commands for immediate access
   - Explains why each was suggested

## Document Types

- **Architecture** - System design and structure
- **Guide** - How-to and implementation guides
- **Protocol** - Standard procedures and workflows
- **Reference** - Lookup documentation
- **Troubleshooting** - Problem-solving guides

## Example Response

```json
{
  "analysis": {
    "detectedKeywords": ["elvis", "debug", "task"],
    "inferredIntent": "debug",
    "contextType": "debugging",
    "confidence": 0.8
  },
  "suggestions": [
    {
      "document": "ELVIS Troubleshooting Guide",
      "path": "/Users/bard/Code/mcp-elvis/docs/TROUBLESHOOTING.md",
      "relevance": 0.95,
      "reason": "Troubleshooting guide for debugging; Matches: elvis, debug",
      "loadCommand": "filesystem:read_file(\"/Users/bard/Code/mcp-elvis/docs/TROUBLESHOOTING.md\")",
      "preview": "Common ELVIS issues and solutions"
    },
    {
      "document": "ELVIS Architecture",
      "path": "/Users/bard/Code/mcp-elvis/docs/ARCHITECTURE.md",
      "relevance": 0.72,
      "reason": "Architecture documentation for understanding; Matches: elvis, task",
      "loadCommand": "filesystem:read_file(\"/Users/bard/Code/mcp-elvis/docs/ARCHITECTURE.md\")",
      "preview": "ELVIS task delegation system architecture"
    }
  ],
  "usage": "To load the most relevant document, use:\nfilesystem:read_file(\"/Users/bard/Code/mcp-elvis/docs/TROUBLESHOOTING.md\")"
}
```

## Adding New Documents

To add documents to the knowledge base, edit `src/knowledge-base.ts`:

```typescript
['your-doc-id', {
  name: 'Your Document Name',
  path: '/path/to/document.md',
  type: 'guide', // or 'architecture', 'protocol', etc.
  description: 'Brief description',
  keywords: ['relevant', 'keywords'],
  relatedDocs: ['other-doc-id'],
  loadCommand: 'brain:obsidian_note("read", "Your Document Name")'
}]
```

## Future Enhancements

- [ ] Learn from usage patterns (which suggestions were helpful)
- [ ] Integration with Mercury heat maps
- [ ] Section-specific suggestions
- [ ] Dynamic pattern learning
- [ ] Context persistence across sessions

## Tips for Best Results

1. **Be Specific** - "debugging ELVIS task delegation" > "fixing ELVIS"
2. **Include Intent** - Helps prioritize the right type of docs
3. **Mention Tools** - Recent tool usage helps identify relevant docs
4. **Provide Feedback** - Helps the system learn (when implemented)

## Architecture

The system consists of:
- **Knowledge Base** - Document metadata and patterns
- **Analyzer** - Context analysis and relevance scoring
- **MCP Server** - Tool interface for Claude

## Troubleshooting

- **No suggestions?** - Try being more specific about what you're working on
- **Wrong suggestions?** - Use the feedback mechanism to improve
- **Missing documents?** - Add them to the knowledge base

## Contributing

To improve Smart Help:
1. Add more documents to the knowledge base
2. Refine keyword patterns
3. Improve intent detection
4. Add new document types
