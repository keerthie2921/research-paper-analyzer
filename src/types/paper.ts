/**
 * @file src/types/paper.ts
 * @description Comprehensive domain interfaces for ResearchPilot AI
 */

export interface CitationFormat {
  bibtex: string;
  ieee: string;
  apa: string;
  mla: string;
}

export interface PaperReference {
  id: string;
  title: string;
  authors: string[];
  year: number;
  venue: string;
  citationsCount: number;
}

export interface SimilarPaper {
  id: string;
  title: string;
  authors: string[];
  year: number;
  similarityScore: number; // 0-100%
  keyDifference: string;
  venue: string;
}

export interface PerformanceMetric {
  metric: string;
  proposedValue: string;
  baselineValue: string;
  improvement: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  citations?: {
    page: number;
    section: string;
    excerpt: string;
  }[];
}

export interface AuthorDetail {
  name: string;
  institution: string;
  country: string;
  domain: string;
  googleScholarUrl?: string;
  orcid?: string;
}

export interface InteractiveKeyword {
  word: string;
  definition: string;
  importance: string;
  location: string;
  relatedConcepts: string[];
}

export interface GraphExplanation {
  metricName: string;
  whatItShows: string;
  keyInsight: string;
  reason: string;
  simpleExplanation: string;
  technicalExplanation: string;
  examPoint: string;
  interviewPoint: string;
}

export interface ResearchInsights {
  researchGap: string;
  noveltyScore: number;
  innovationScore: number;
  practicalImpact: string;
  futureImprovements: string;
  realWorldApplications: string[];
  researchContribution: string;
  researchQualityScore: number;
}

export interface DatasetDetails {
  name: string;
  size: string;
  source: string;
  isPublic: boolean;
  dataType: string;
  downloadUrl?: string;
}

export interface PaperStatsDetails {
  pages: number;
  words: number;
  figures: number;
  tables: number;
  equations: number;
  algorithmsCount: number;
  referencesCount: number;
  readingTimeMinutes: number;
}

export interface ConfidenceScores {
  summary: number;
  method: number;
  result: number;
  citation: number;
}

export interface ResearchTimelineStep {
  stage: 'Problem' | 'Existing Methods' | 'Research Gap' | 'Proposed Method' | 'Experiments' | 'Results' | 'Conclusion';
  title: string;
  description: string;
}

export interface DifficultyDetails {
  rating: 'Beginner' | 'Intermediate' | 'Advanced';
  prerequisites: string[];
  suitableAudience: string;
  estimatedReadingTime: string;
  requiredKnowledge: string[];
}

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  category: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  examTip: string;
}

export interface StudyKitDetails {
  summary: string;
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  revisionNotes: string[];
  importantTopics: string[];
  formulaSheet: { title: string; formula: string; description: string }[];
  keyDefinitions: { term: string; definition: string }[];
  vivaQuestions: { question: string; sampleAnswer: string }[];
  interviewQuestions: { question: string; modelAnswer: string }[];
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string[];
  affiliation: string;
  year: number;
  doi: string;
  venue: string;
  fileType: 'PDF' | 'DOCX' | 'IEEE';
  fileSize: string;
  uploadDate: string;
  status: 'Analyzed' | 'Processing' | 'Ready';
  
  // 13 Required Analysis Fields
  executiveSummary: string;
  researchProblem: string;
  proposedSolution: string;
  methodology: string;
  dataset: string;
  algorithms: string[];
  results: string;
  limitations: string;
  futureWork: string;
  noveltyScore: number; // 0-100
  noveltyRating: 'Incremental' | 'Significant' | 'Breakthrough' | 'Pioneering';
  keywords: string[];
  citations: CitationFormat;
  references: PaperReference[];

  // Advanced feature additions
  isFavorite?: boolean;
  similarPapers: SimilarPaper[];
  performanceMetrics: PerformanceMetric[];
  chatHistory: ChatMessage[];

  // Enhanced features
  estimatedReadingTime?: string;
  researchDomain?: string;
  difficultyLevel?: 'Beginner' | 'Intermediate' | 'Advanced';
  overallAiScore?: number;
  lastAnalyzedDate?: string;
  subjectCategory?: string;

  authorsDetail?: AuthorDetail[];
  languageSummaries?: {
    english: string;
    telugu: string;
    hindi: string;
    tamil: string;
    kannada: string;
  };
  simplifiedSummaries?: {
    beginner: string;
    technical: string;
    fiveMark: string;
    tenMark: string;
    interview: string;
  };
  structuredSections?: {
    objective: string;
    researchProblem: string;
    methodology: string;
    dataset: string;
    experiments: string;
    results: string;
    advantages: string;
    limitations: string;
    futureWork: string;
    conclusion: string;
  };
  graphExplanations?: GraphExplanation[];
  interactiveKeywordsDetail?: InteractiveKeyword[];
  researchInsightsDetail?: ResearchInsights;
  datasetDetail?: DatasetDetails;
  paperStatsDetail?: PaperStatsDetails;
  confidenceScoresDetail?: ConfidenceScores;
  timelineDetail?: ResearchTimelineStep[];
  difficultyDetail?: DifficultyDetails;
  studyKitDetail?: StudyKitDetails;
}

export interface UserStats {
  papersAnalyzed: number;
  citationsExported: number;
  aiQueriesExecuted: number;
  averageNoveltyScore: number;
  tokensProcessed: number;
  accuracyRate: number; // e.g. 99.4%
}
