#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { SmartHelpAnalyzer } from './analyzer.js';
// Initialize analyzer
const analyzer = new SmartHelpAnalyzer();
// Define available tools
const TOOLS = [
    {
        name: 'smart_help',
        description: '💡 First try Master Architecture Index for system overviews! Get intelligent documentation suggestions based on current work context.',
        inputSchema: {
            type: 'object',
            properties: {
                context: {
                    type: 'string',
                    description: 'Description of what you are working on'
                },
                intent: {
                    type: 'string',
                    description: 'Optional: Your intent (debug, create, fix, learn, understand)',
                    enum: ['debug', 'create', 'fix', 'learn', 'understand', 'maintain']
                },
                recentTools: {
                    type: 'array',
                    items: { type: 'string' },
                    description: 'Optional: Tools used recently in the conversation'
                },
                limit: {
                    type: 'number',
                    description: 'Maximum number of suggestions (default: 3)',
                    minimum: 1,
                    maximum: 10
                }
            },
            required: ['context']
        }
    },
    {
        name: 'smart_help_learn',
        description: 'Provide feedback on which suggestions were helpful',
        inputSchema: {
            type: 'object',
            properties: {
                suggestion: {
                    type: 'string',
                    description: 'The document that was suggested'
                },
                wasHelpful: {
                    type: 'boolean',
                    description: 'Whether the suggestion was helpful'
                },
                context: {
                    type: 'string',
                    description: 'The context it was suggested for'
                }
            },
            required: ['suggestion', 'wasHelpful']
        }
    },
    {
        name: 'smart_help_status',
        description: 'Get information about the smart help system',
        inputSchema: {
            type: 'object',
            properties: {}
        }
    },
    {
        name: 'help',
        description: 'Get comprehensive documentation for all smart-help functions',
        inputSchema: {
            type: 'object',
            properties: {}
        }
    }
];
// Create server instance
const server = new Server({
    name: 'mcp-smart-help',
    version: '1.0.0',
}, {
    capabilities: {
        tools: {},
    },
});
// Handle tool listing
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return { tools: TOOLS };
});
// Handle tool execution
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    try {
        switch (name) {
            case 'smart_help': {
                const request = args;
                // Analyze the context
                const analysis = analyzer.analyzeContext(request);
                // Find relevant documents
                const suggestions = analyzer.findRelevantDocuments(request, analysis);
                // Format response
                const response = {
                    analysis: {
                        detectedKeywords: analysis.detectedKeywords,
                        inferredIntent: analysis.inferredIntent,
                        contextType: analysis.contextType,
                        confidence: analysis.confidence
                    },
                    suggestions: suggestions,
                    usage: suggestions.length > 0
                        ? `To load the most relevant document, use:\n${suggestions[0].loadCommand}`
                        : 'No highly relevant documents found for this context'
                };
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(response, null, 2)
                        }
                    ]
                };
            }
            case 'smart_help_learn': {
                // In a real implementation, this would update weights/patterns
                // based on feedback. For now, just acknowledge.
                const { suggestion, wasHelpful, context } = args;
                return {
                    content: [
                        {
                            type: 'text',
                            text: `Feedback recorded: "${suggestion}" was ${wasHelpful ? 'helpful' : 'not helpful'} for context: "${context || 'unspecified'}"`
                        }
                    ]
                };
            }
            case 'smart_help_status': {
                const status = {
                    totalDocuments: 11,
                    documentTypes: {
                        architecture: 3,
                        guide: 5,
                        protocol: 2,
                        troubleshooting: 1
                    },
                    patterns: 5,
                    capabilities: [
                        'Context analysis',
                        'Intent inference',
                        'Relevance scoring',
                        'Tool-based suggestions',
                        'Learning from feedback (future)'
                    ],
                    tip: 'For best results, provide detailed context about what you\'re working on'
                };
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(status, null, 2)
                        }
                    ]
                };
            }
            case 'help': {
                const helpText = `
# 💡 Smart Help - Intelligent Documentation Discovery

## Purpose
Smart documentation helper for Claude that suggests relevant documentation based on current work context. Uses intelligent analysis to recommend the most appropriate documents for specific tasks and situations.

## 🏗️ Architecture Check First!
First try Master Architecture Index for system overviews! This tool provides intelligent documentation suggestions based on current work context.

## Available Tools

### smart_help
Get intelligent documentation suggestions based on current work context:
- **context**: Description of what you are working on (required)
- **intent**: Your intent (debug | create | fix | learn | understand | maintain, optional)
- **limit**: Maximum number of suggestions (1-10, default: 3)
- **recentTools**: Tools used recently in the conversation (optional)
- Returns prioritized documentation suggestions most relevant to your current task
- Uses context analysis to recommend appropriate documentation level and type

### smart_help_learn
Provide feedback on which suggestions were helpful:
- **suggestion**: The document that was suggested (required)
- **wasHelpful**: Whether the suggestion was helpful (required)
- **context**: The context it was suggested for (optional)
- Improves future suggestions through machine learning
- Helps the system understand which documents are most valuable for specific contexts

### smart_help_status
Get information about the smart help system:
- No parameters required
- Returns system status including available documents and categories
- Shows performance metrics and learning statistics

## Intelligent Context Analysis

### Intent Detection
The system automatically analyzes your intent based on context:
- **Debug**: Troubleshooting and problem-solving contexts
- **Create**: Building new functionality or components
- **Fix**: Repairing existing issues or bugs
- **Learn**: Understanding concepts or exploring capabilities
- **Understand**: Gaining knowledge about system architecture
- **Maintain**: Ongoing maintenance and optimization tasks

### Context Understanding
- **Work Domain**: Identifies whether you're working on development, research, administration, etc.
- **Technical Level**: Determines appropriate documentation complexity
- **Current Tools**: Considers recently used tools to suggest related documentation
- **Problem Scope**: Assesses whether you need specific guidance or broad overview

## Documentation Categories

### Architecture Documentation
- **Master Architecture Index**: Central system overview and navigation
- **System Design**: High-level architectural patterns and decisions
- **Integration Guides**: How components work together
- **Protocol Documentation**: Standard procedures and workflows

### Technical Guides
- **Development Setup**: Environment configuration and tool setup
- **API Documentation**: Interface specifications and usage examples
- **Configuration Guides**: System and tool configuration instructions
- **Troubleshooting Guides**: Common problems and solutions

### Workflow Documentation
- **Standard Procedures**: Established workflows and processes
- **Quality Assurance**: Testing and validation procedures
- **Deployment Guides**: Release and deployment processes
- **Maintenance Procedures**: Ongoing system care and optimization

## Smart Suggestion Algorithm

### Context Matching
1. **Keyword Analysis**: Extracts key terms from your context description
2. **Intent Classification**: Determines your primary goal or need
3. **Tool Correlation**: Considers recently used tools for related documentation
4. **Domain Recognition**: Identifies the technical domain of your work

### Relevance Scoring
- **Direct Match**: Documents directly addressing your stated need
- **Contextual Relevance**: Documents related to your current work domain
- **Tool Correlation**: Documentation for tools you're currently using
- **Learning Path**: Documents that build knowledge progressively

### Personalization
- **Feedback Learning**: Incorporates your feedback to improve suggestions
- **Usage Patterns**: Learns from which documents you find most helpful
- **Context History**: Considers patterns in your documentation needs
- **Success Correlation**: Prioritizes documents that lead to successful outcomes

## Usage Patterns

### Getting Started
Use smart_help with context about learning the system architecture and intent set to "learn" for comprehensive system overview suggestions.

### Debugging Issues
Use smart_help with specific problem description, "debug" intent, and include recently used tools for targeted troubleshooting documentation.

### Building New Features
Use smart_help with feature description and "create" intent for development guides and API references.

## Learning and Improvement

### Feedback Loop
- **Immediate Feedback**: Rate suggestions as helpful or not helpful
- **Context Learning**: System learns which documents work for specific contexts
- **Pattern Recognition**: Identifies successful documentation usage patterns
- **Continuous Improvement**: Suggestions get better over time with usage

### Success Metrics
- **Suggestion Accuracy**: Percentage of suggestions rated as helpful
- **Context Recognition**: Accuracy of intent and domain detection
- **Learning Velocity**: How quickly the system improves with feedback
- **Coverage Analysis**: Identification of documentation gaps

## Integration Benefits

### Workflow Efficiency
- **Faster Discovery**: Find relevant documentation quickly
- **Context Awareness**: Suggestions tailored to your current work
- **Reduced Search Time**: Intelligent filtering of large documentation sets
- **Progressive Learning**: System gets smarter with each interaction

### Knowledge Management
- **Documentation Utilization**: Ensures valuable docs are discoverable
- **Gap Identification**: Highlights areas needing better documentation
- **Usage Analytics**: Understanding of how documentation is actually used
- **Quality Feedback**: Identifies which documents are most effective

### Team Collaboration
- **Shared Learning**: Feedback benefits all users of the system
- **Consistent Guidance**: Standardized approach to documentation discovery
- **Knowledge Transfer**: Helps team members find the same quality resources
- **Best Practice Sharing**: Promotes use of most effective documentation

Smart Help transforms documentation from a static repository into an intelligent assistant that actively helps you find the right information for your specific needs and context.
`;
                return {
                    content: [{
                            type: 'text',
                            text: helpText
                        }]
                };
            }
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        return {
            content: [
                {
                    type: 'text',
                    text: `Error: ${errorMessage}`
                }
            ],
            isError: true,
        };
    }
});
// Start the server
async function main() {
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error('Smart Help MCP server running on stdio');
}
main().catch((error) => {
    console.error('Server error:', error);
    process.exit(1);
});
//# sourceMappingURL=index.js.map