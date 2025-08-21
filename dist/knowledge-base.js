// Core architecture and system documents
export const KNOWLEDGE_BASE = new Map([
    ['master-architecture-index', {
            name: 'Master Architecture Index',
            path: '/Users/bard/Code/claude-brain/data/BrainVault/Master Architecture Index.md',
            type: 'architecture',
            description: 'Top-level overview of all system architectures',
            keywords: ['architecture', 'system', 'overview', 'index', 'components'],
            relatedDocs: ['brain-system-architecture', 'architecture-doc-index'],
            loadCommand: 'brain:obsidian_note("read", "Master Architecture Index")'
        }],
    ['brain-system-architecture', {
            name: 'Brain System Architecture',
            path: '/Users/bard/Code/claude-brain/data/BrainVault/Brain System Architecture.md',
            type: 'architecture',
            description: 'Detailed Brain system design and components',
            keywords: ['brain', 'memory', 'state', 'architecture', 'mcp', 'execution'],
            relatedDocs: ['master-architecture-index', 'brain-init-protocol'],
            loadCommand: 'brain:obsidian_note("read", "Brain System Architecture")'
        }],
    ['mcp-server-dev-guide', {
            name: 'MCP Server Development Guide',
            path: '/Users/bard/Code/claude-brain/data/BrainVault/MCP Server Development Guide.md',
            type: 'guide',
            description: 'Patterns and anti-patterns for MCP tool development',
            keywords: ['mcp', 'tool', 'development', 'create', 'server', 'pattern'],
            relatedDocs: ['master-protocol-index'],
            loadCommand: 'brain:obsidian_note("read", "MCP Server Development Guide")'
        }],
    ['master-protocol-index', {
            name: 'Master Protocol Index',
            path: '/Users/bard/Code/claude-brain/data/BrainVault/Master Protocol Index.md',
            type: 'reference',
            description: 'Index of all system protocols',
            keywords: ['protocol', 'procedure', 'standard', 'guide', 'workflow'],
            relatedDocs: ['architecture-update-protocol', 'protocol-decision-guide'],
            loadCommand: 'brain:obsidian_note("read", "Master Protocol Index")'
        }],
    ['architecture-update-protocol', {
            name: 'Architecture Update Protocol',
            path: '/Users/bard/Code/claude-brain/data/BrainVault/Architecture Update Protocol.md',
            type: 'protocol',
            description: 'How to maintain architecture documentation',
            keywords: ['update', 'maintain', 'architecture', 'document', 'protocol'],
            relatedDocs: ['master-architecture-index', 'brain-system-architecture'],
            loadCommand: 'brain:obsidian_note("read", "Architecture Update Protocol")'
        }],
    ['elvis-architecture', {
            name: 'ELVIS Architecture',
            path: '/Users/bard/Code/mcp-elvis/docs/ARCHITECTURE.md',
            type: 'architecture',
            description: 'ELVIS task delegation system architecture',
            keywords: ['elvis', 'task', 'delegation', 'ollama', 'workflow'],
            relatedDocs: ['elvis-troubleshooting', 'master-architecture-index'],
            loadCommand: 'filesystem:read_file("/Users/bard/Code/mcp-elvis/docs/ARCHITECTURE.md")'
        }],
    ['elvis-troubleshooting', {
            name: 'ELVIS Troubleshooting',
            path: '/Users/bard/Code/mcp-elvis/docs/TROUBLESHOOTING.md',
            type: 'troubleshooting',
            description: 'Common ELVIS issues and solutions',
            keywords: ['elvis', 'troubleshoot', 'debug', 'error', 'fix', 'problem'],
            relatedDocs: ['elvis-architecture'],
            loadCommand: 'filesystem:read_file("/Users/bard/Code/mcp-elvis/docs/TROUBLESHOOTING.md")'
        }],
    ['brain-manager-readme', {
            name: 'Brain Manager README',
            path: '/Users/bard/Code/mcp-brain-manager/README.md',
            type: 'guide',
            description: 'Brain Manager context management and orchestration',
            keywords: ['brain', 'manager', 'context', 'project', 'switch', 'orchestration'],
            relatedDocs: ['brain-system-architecture'],
            loadCommand: 'filesystem:read_file("/Users/bard/Code/mcp-brain-manager/README.md")'
        }],
    ['mercury-evolution-readme', {
            name: 'Mercury Evolution README',
            path: '/Users/bard/Code/mcp-mercury-evolution/README.md',
            type: 'guide',
            description: 'Heat maps and adaptive context loading',
            keywords: ['mercury', 'heat', 'map', 'context', 'adaptive', 'evolution'],
            relatedDocs: ['brain-manager-readme'],
            loadCommand: 'filesystem:read_file("/Users/bard/Code/mcp-mercury-evolution/README.md")'
        }],
    ['execution-server-readme', {
            name: 'Execution Server Documentation',
            path: '/Users/bard/Code/mcp-execution-server/README.md',
            type: 'guide',
            description: 'Brain execution server setup and API',
            keywords: ['execution', 'server', 'code', 'run', 'python', 'shell'],
            relatedDocs: ['brain-system-architecture'],
            loadCommand: 'filesystem:read_file("/Users/bard/Code/mcp-execution-server/README.md")'
        }],
    ['installation-guide', {
            name: 'Claude Brain Installation Guide',
            path: '/Users/bard/Code/claude-brain/INSTALLATION.md',
            type: 'guide',
            description: 'Complete installation instructions for Claude Brain',
            keywords: ['install', 'setup', 'configure', 'initialization'],
            relatedDocs: ['brain-system-architecture', 'execution-server-readme'],
            loadCommand: 'filesystem:read_file("/Users/bard/Code/claude-brain/INSTALLATION.md")'
        }]
]);
// Patterns that indicate when certain documents are needed
export const DOCUMENT_PATTERNS = new Map([
    ['architecture-needed', {
            keywords: ['how', 'works', 'design', 'structure', 'component', 'system'],
            intents: ['understand', 'learn', 'explore'],
            tools: [],
            weight: 0.8
        }],
    ['mcp-development', {
            keywords: ['mcp', 'tool', 'create', 'develop', 'build', 'new'],
            intents: ['create', 'develop'],
            tools: ['filesystem:create_directory', 'filesystem:write_file'],
            weight: 0.9
        }],
    ['debugging-needed', {
            keywords: ['error', 'broken', 'fix', 'debug', 'issue', 'problem', 'troubleshoot'],
            intents: ['debug', 'fix'],
            tools: ['brain:brain_execute', 'filesystem:read_file'],
            weight: 0.85
        }],
    ['protocol-needed', {
            keywords: ['protocol', 'procedure', 'how to', 'workflow', 'standard'],
            intents: ['follow', 'implement'],
            tools: [],
            weight: 0.75
        }],
    ['maintenance-needed', {
            keywords: ['update', 'maintain', 'document', 'change', 'modify'],
            intents: ['maintain', 'update'],
            tools: ['brain:obsidian_note', 'filesystem:edit_file'],
            weight: 0.8
        }]
]);
// Intent keywords to help classify user intent
export const INTENT_KEYWORDS = {
    debug: ['fix', 'broken', 'error', 'issue', 'problem', 'troubleshoot', 'debug', 'wrong'],
    create: ['create', 'build', 'new', 'develop', 'implement', 'make', 'construct'],
    understand: ['how', 'what', 'why', 'explain', 'understand', 'learn', 'works'],
    maintain: ['update', 'maintain', 'document', 'change', 'modify', 'improve'],
    fix: ['fix', 'repair', 'resolve', 'solve', 'patch'],
    learn: ['learn', 'study', 'understand', 'explore', 'research']
};
// Context type indicators
export const CONTEXT_INDICATORS = {
    development: ['create', 'build', 'implement', 'develop', 'code', 'function'],
    debugging: ['error', 'bug', 'issue', 'problem', 'broken', 'fail'],
    learning: ['understand', 'learn', 'how', 'what', 'why', 'explain'],
    maintenance: ['update', 'maintain', 'document', 'refactor', 'improve'],
    planning: ['design', 'plan', 'architecture', 'structure', 'organize']
};
//# sourceMappingURL=knowledge-base.js.map