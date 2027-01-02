import { mathsStatic } from "./static-ai-maths";

// MCQ tuple format: [question, [4 options], correctIndex (0-3), explanation]
export type McqTuple = [string, string[], number, string];

export interface ChapterStatic {
  summary: string;
  keyPoints: string[];
  hinglishSummary: string;
  hinglishKeyPoints: string[];
  mcqs: McqTuple[];
}

export interface StaticSummary {
  summary: string;
  keyPoints: string[];
  hinglishSummary: string;
  hinglishKeyPoints: string[];
}

export interface StaticMcq {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

// Add more subjects here as their files are created, e.g. ...scienceStatic
const allStatic: Record<string, ChapterStatic> = {
  ...mathsStatic,
};

export const staticSummaries: Record<string, StaticSummary> = {};
export const staticMcqs: Record<string, StaticMcq[]> = {};

for (const [chapterId, c] of Object.entries(allStatic)) {
  staticSummaries[chapterId] = {
    summary: c.summary,
    keyPoints: c.keyPoints,
    hinglishSummary: c.hinglishSummary,
    hinglishKeyPoints: c.hinglishKeyPoints,
  };
  staticMcqs[chapterId] = c.mcqs.map(([question, options, correctIndex, explanation], i) => ({
    id: `q${i + 1}`,
    question,
    options,
    correctIndex,
    explanation,
  }));
}
