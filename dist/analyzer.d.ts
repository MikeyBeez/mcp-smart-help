import { SmartHelpRequest, HelpSuggestion, AnalysisResult } from './types.js';
export declare class SmartHelpAnalyzer {
    analyzeContext(request: SmartHelpRequest): AnalysisResult;
    findRelevantDocuments(request: SmartHelpRequest, analysis: AnalysisResult): HelpSuggestion[];
    private generateReason;
    private generatePreview;
    private inferIntent;
    private determineContextType;
    private matchesContextType;
}
//# sourceMappingURL=analyzer.d.ts.map