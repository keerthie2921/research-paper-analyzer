import axios from 'axios';

export interface PaperSummary {
  executive_summary: string;
  core_contribution: string;
  target_problem: string;
  key_findings: string[];
}

export interface MethodologyDetail {
  paradigm: string;
  step_by_step_workflow: string[];
  novel_techniques: string[];
  experimental_setup: string;
}

export interface ResearchGapItem {
  gap_title: string;
  description: string;
  how_addressed: string;
}

export interface FutureWorkItem {
  direction: string;
  potential_impact: string;
}

export interface AlgorithmDetail {
  name: string;
  description: string;
  complexity_or_formulation?: string;
}

export interface DatasetDetail {
  name: string;
  domain: string;
  sample_size_or_details: string;
  performance_metrics: string;
}

export interface VivaQuestion {
  question: string;
  model_answer: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | string;
}

export interface FlashcardItem {
  concept: string;
  definition: string;
}

export interface SlideOutlineItem {
  slide_number: number;
  title: string;
  bullet_points: string[];
  key_takeaway: string;
}

export interface AcademicBlogPost {
  headline: string;
  subtitle: string;
  introduction: string;
  body_sections: string[];
  conclusion: string;
}

export interface PaperIntelligenceAnalysis {
  document_id: string;
  paper_title: string;
  summary: PaperSummary;
  methodology: MethodologyDetail;
  research_gaps: ResearchGapItem[];
  future_work: FutureWorkItem[];
  advantages: string[];
  limitations: string[];
  algorithms: AlgorithmDetail[];
  datasets: DatasetDetail[];
  viva_questions: VivaQuestion[];
  flashcards: FlashcardItem[];
  presentation: SlideOutlineItem[];
  blog_post: AcademicBlogPost;
}

export interface IntelligenceAnalysisResponse {
  success: boolean;
  message: string;
  intelligence: PaperIntelligenceAnalysis;
}

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '/api/v1';

export const intelligenceApi = {
  /**
   * Triggers Gemini AI synthesis for a document.
   */
  async analyzeDocument(documentId: string, rawTextOverride?: string): Promise<PaperIntelligenceAnalysis> {
    const response = await axios.post<IntelligenceAnalysisResponse>(
      `${API_BASE_URL}/intelligence/analyze`,
      {
        document_id: documentId,
        raw_text_override: rawTextOverride,
      }
    );
    return response.data.intelligence;
  },

  /**
   * Fetches existing research intelligence by Document ID.
   */
  async getIntelligence(documentId: string): Promise<PaperIntelligenceAnalysis> {
    const response = await axios.get<IntelligenceAnalysisResponse>(
      `${API_BASE_URL}/intelligence/${documentId}`
    );
    return response.data.intelligence;
  },
};
