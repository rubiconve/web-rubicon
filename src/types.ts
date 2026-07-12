export interface Inquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  timestamp: string;
  status: "PENTENTE" | "TRANSMITIDO" | "COMPLETO";
}

export interface Technology {
  id: string;
  name: string;
  category: "INFRASTRUCTURE" | "AI_DATA" | "AUTOMATION";
  iconName: string;
  description: string;
  specifications: string[];
  metrics: string;
}

export interface Solution {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  highlights: string[];
  description: string;
  architecture: string[];
  technicalSpecs: string;
}
