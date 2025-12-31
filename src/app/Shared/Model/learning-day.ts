export interface LearningDay {
  day: number;
  title: string;
  keyConcepts: string[];
  tasks: {
    id: number;
    title: string;
  }[];
  notes: {
    title: string;
    content: string;
  }[];
}
