export interface MonitoringTool {
  id: string;
  name: string;
  purpose: string;
  whoPrepares: string;
  whoChecks: string;
  schedule: string;
  requiredChecks: string[];
  referenceSource: string;
  reminder: string;
  fullGuide: string;
}

export interface CampGuideSection {
  id: string;
  title: string;
  purpose: string;
  details: any; // Can be a string, array of steps, or key-value list
  coordinatorRole: string;
}

export interface VoiceQuestion {
  id: number;
  category: string;
  english: string;
  chinese: string;
}

export interface PrepDocument {
  id: number;
  priority: number;
  name: string;
  whyNeeded: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

export interface StaticSchedule {
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Anytime';
  items: {
    toolOrActivity: string;
    whoChecks: string;
    action: string;
  }[];
}

export interface CommonMistake {
  id: string;
  tool: string;
  mistake: string;
  correctWay: string;
}

export interface FAQItem {
  q: string;
  a: string;
  category: 'Monitoring' | 'English Camp' | 'Access & Platform';
}
