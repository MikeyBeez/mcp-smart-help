export interface SmartHelpRequest {
    context: string;
    intent?: string;
    recentTools?: string[];
    limit?: number;
}
export interface HelpSuggestion {
    document: string;
    path: string;
    relevance: number;
    reason: string;
    section?: string;
    loadCommand: string;
    preview?: string;
}
export interface DocumentPattern {
    keywords: string[];
    intents: string[];
    tools: string[];
    weight: number;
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
//# sourceMappingURL=types.d.ts.map