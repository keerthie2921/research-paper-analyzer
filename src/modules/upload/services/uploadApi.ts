import axios from 'axios';

export interface DocumentValidationResult {
  is_valid: boolean;
  filename: string;
  file_size_bytes: number;
  file_type: string;
  mime_type: string;
  error_message?: string;
  warnings: string[];
}

export interface DocumentMetadata {
  title: string;
  authors: string[];
  abstract: string;
  keywords: string[];
  doi?: string;
  page_count: number;
  word_count: number;
  is_ieee_format: boolean;
}

export interface DocumentPreviewData {
  document_id: string;
  filename: string;
  file_type: string;
  file_size_formatted: string;
  upload_timestamp: string;
  preview_snippet: string;
  outline_sections: string[];
  metadata: DocumentMetadata;
}

export interface DocumentUploadResponse {
  success: boolean;
  message: string;
  document_id: string;
  preview: DocumentPreviewData;
}

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '/api/v1';

export const uploadApi = {
  /**
   * Performs pre-flight document validation.
   */
  async validateDocument(file: File): Promise<DocumentValidationResult> {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await axios.post<DocumentValidationResult>(
        `${API_BASE_URL}/upload/validate`,
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' },
        }
      );
      return response.data;
    } catch (error: any) {
      if (error.response?.data?.detail) {
        return {
          is_valid: false,
          filename: file.name,
          file_size_bytes: file.size,
          file_type: file.name.endsWith('.pdf') ? 'PDF' : 'DOCX',
          mime_type: file.type,
          error_message: error.response.data.detail,
          warnings: [],
        };
      }
      return {
        is_valid: false,
        filename: file.name,
        file_size_bytes: file.size,
        file_type: 'PDF',
        mime_type: file.type,
        error_message: 'Validation failed due to a network connection issue.',
        warnings: [],
      };
    }
  },

  /**
   * Uploads paper document with real-time progress callbacks.
   */
  async uploadDocument(
    file: File,
    onProgress?: (percent: number) => void
  ): Promise<DocumentUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post<DocumentUploadResponse>(
      `${API_BASE_URL}/upload`,
      formData,
      {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          if (progressEvent.total && onProgress) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            onProgress(percentCompleted);
          }
        },
      }
    );

    return response.data;
  },
};
