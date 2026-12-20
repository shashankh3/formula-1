export type ConceptSubject = 'quant' | 'reasoning';

export interface ConceptWorkedExample {
  label?: string;
  problem: string;
  steps: string[];
  answer: string;
}

export interface ConceptLesson {
  id: string;
  subject: ConceptSubject;
  unit: string;
  order: number;
  title: string;
  tagline: string;
  examTags: ('RBI' | 'SBI Pre' | 'SBI Mains' | 'SSC')[];
  practiceTopicId: string;
  simpleIdea: string;
  whyItMatters?: string;
  rules: {
    heading: string;
    detail: string;
  }[];
  workedExample: ConceptWorkedExample;
  extraExamples?: ConceptWorkedExample[];
  shortcut: string;
  commonTrap: string;
  whenToSkip?: string;
  remember: string;
}
