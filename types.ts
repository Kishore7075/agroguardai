
export interface PesticideRecommendation {
  name: string;
  type: string;
  dosage: string;
}

export interface AnalysisResult {
  cropName: string;
  healthStatus: 'Healthy' | 'Caution' | 'Infected' | 'Unknown';
  issueDetected: string;
  description: string;
  symptoms: string[];
  pesticideRecommendations: PesticideRecommendation[];
  organicSolutions: string[];
  preventionTips: string[];
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  imageUrl: string;
  result: AnalysisResult;
}
