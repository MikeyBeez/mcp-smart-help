// Types for the smart help system
export interface SmartHelpRequest {
  context: string;           // What the user is working on
  intent?: string;          // Optional: debug, create, fix, learn, understand
  recentTools?: string[];   // Tools used recently in conversation
  limit?: number;          // Max suggestions (default 3)
}

export interface HelpSuggestion {
  document: string;         // Document name
  path: string;            // Full path to document
  relevance: number;       // 0-1 relevance score
  reason: string;          // Why this was suggested
  section?: string;        // Specific section if applicable
  loadCommand: string;     // How to load it
  preview?: string;        // Brief preview of relevant content
}

export interface DocumentPattern {
  keywords: string[];      // Keywords that indicate need for this doc
  intents: string[];      // Intents this doc helps with
  tools: string[];        // Tools often used with this doc
  weight: number;         // Base relevance weight
}

export interface KnowledgeBase {
  documents: Map<string, DocumentMetadata>;
  patterns: Map<string, DocumentPattern>;
}

export interface DocumentMetadata {
  name: string;
  path: string;
  type: 'architecture' | 'protocol' | 'guide' | 'reference' | 'troubleshooting';
  description: string;
  keywords: string[];
  relatedDocs: string[];
  loadCommand: string;
}

export interface AnalysisResult {
  detectedKeywords: string[];
  inferredIntent: string;
  contextType: 'development' | 'debugging' | 'learning' | 'maintenance' | 'planning';
  confidence: number;
}
