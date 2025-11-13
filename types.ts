
export interface UploadedFile {
  id: string;
  name: string;
  content: string;
  type: string;
}

export interface Evidence {
  filename: string;
  citation: string;
  excerpt: string;
}

export interface GeminiResponse {
  shortAnswer: string;
  confidence: 'High' | 'Medium' | 'Low';
  evidence: Evidence[];
  followUpSuggestions: string[];
}
