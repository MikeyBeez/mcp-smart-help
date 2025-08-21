import { KNOWLEDGE_BASE, DOCUMENT_PATTERNS, INTENT_KEYWORDS, CONTEXT_INDICATORS } from './knowledge-base.js';
export class SmartHelpAnalyzer {
    // Analyze the context to understand what the user is working on
    analyzeContext(request) {
        const contextLower = request.context.toLowerCase();
        const detectedKeywords = [];
        // Extract keywords from context
        for (const [docId, metadata] of KNOWLEDGE_BASE) {
            for (const keyword of metadata.keywords) {
                if (contextLower.includes(keyword)) {
                    detectedKeywords.push(keyword);
                }
            }
        }
        // Infer intent
        let inferredIntent = request.intent || this.inferIntent(contextLower);
        // Determine context type
        let contextType = this.determineContextType(contextLower);
        // Calculate confidence based on keyword matches
        const confidence = Math.min(detectedKeywords.length / 5, 1.0);
        return {
            detectedKeywords,
            inferredIntent,
            contextType,
            confidence
        };
    }
    // Find the most relevant documents
    findRelevantDocuments(request, analysis) {
        const suggestions = [];
        const scores = new Map();
        // Score each document based on relevance
        for (const [docId, metadata] of KNOWLEDGE_BASE) {
            let score = 0;
            // Keyword matching
            for (const keyword of analysis.detectedKeywords) {
                if (metadata.keywords.includes(keyword)) {
                    score += 0.2;
                }
            }
            // Intent matching
            for (const [patternId, pattern] of DOCUMENT_PATTERNS) {
                if (pattern.intents.includes(analysis.inferredIntent)) {
                    // Check if this pattern's keywords match the document
                    const patternKeywordMatch = pattern.keywords.some(k => metadata.keywords.includes(k));
                    if (patternKeywordMatch) {
                        score += pattern.weight * 0.3;
                    }
                }
            }
            // Recent tool usage matching
            if (request.recentTools) {
                for (const tool of request.recentTools) {
                    // Check if document is related to tools being used
                    if (metadata.keywords.some(k => tool.toLowerCase().includes(k))) {
                        score += 0.15;
                    }
                }
            }
            // Context type bonus
            if (this.matchesContextType(metadata, analysis.contextType)) {
                score += 0.2;
            }
            // Store score if relevant
            if (score > 0.1) {
                scores.set(docId, score);
            }
        }
        // Sort by score and create suggestions
        const sortedDocs = Array.from(scores.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, request.limit || 3);
        for (const [docId, score] of sortedDocs) {
            const metadata = KNOWLEDGE_BASE.get(docId);
            suggestions.push({
                document: metadata.name,
                path: metadata.path,
                relevance: Math.min(score, 1.0),
                reason: this.generateReason(metadata, analysis, score),
                loadCommand: metadata.loadCommand,
                preview: this.generatePreview(metadata, analysis)
            });
        }
        return suggestions;
    }
    // Generate a human-readable reason for the suggestion
    generateReason(metadata, analysis, score) {
        const reasons = [];
        if (analysis.inferredIntent) {
            if (metadata.type === 'troubleshooting' && analysis.inferredIntent === 'debug') {
                reasons.push('Troubleshooting guide for debugging');
            }
            else if (metadata.type === 'architecture' && analysis.inferredIntent === 'understand') {
                reasons.push('Architecture documentation for understanding');
            }
            else if (metadata.type === 'guide' && analysis.inferredIntent === 'create') {
                reasons.push('Development guide for creation');
            }
        }
        if (analysis.detectedKeywords.length > 0) {
            const matchedKeywords = analysis.detectedKeywords.filter(k => metadata.keywords.includes(k));
            if (matchedKeywords.length > 0) {
                reasons.push(`Matches: ${matchedKeywords.join(', ')}`);
            }
        }
        if (reasons.length === 0) {
            reasons.push(`Relevant ${metadata.type} for current work`);
        }
        return reasons.join('; ');
    }
    // Generate a preview of what's in the document
    generatePreview(metadata, analysis) {
        // In a real implementation, we might read the file and extract
        // relevant sections. For now, return the description.
        return metadata.description;
    }
    // Infer intent from context
    inferIntent(context) {
        let maxScore = 0;
        let bestIntent = 'understand'; // default
        for (const [intent, keywords] of Object.entries(INTENT_KEYWORDS)) {
            const score = keywords.filter(k => context.includes(k)).length;
            if (score > maxScore) {
                maxScore = score;
                bestIntent = intent;
            }
        }
        return bestIntent;
    }
    // Determine the type of work being done
    determineContextType(context) {
        let maxScore = 0;
        let bestType = 'development'; // default
        for (const [type, keywords] of Object.entries(CONTEXT_INDICATORS)) {
            const score = keywords.filter(k => context.includes(k)).length;
            if (score > maxScore) {
                maxScore = score;
                bestType = type;
            }
        }
        return bestType;
    }
    // Check if document matches context type
    matchesContextType(metadata, contextType) {
        const typeMatches = {
            'development': ['guide', 'architecture', 'protocol'],
            'debugging': ['troubleshooting', 'guide'],
            'learning': ['architecture', 'reference', 'guide'],
            'maintenance': ['protocol', 'architecture'],
            'planning': ['architecture', 'reference']
        };
        return typeMatches[contextType]?.includes(metadata.type) || false;
    }
}
//# sourceMappingURL=analyzer.js.map