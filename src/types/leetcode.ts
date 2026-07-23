export interface LeetCodeStatsResponse {
  username: string;
  totalSolved: number;
  totalQuestions: number;
  easy: {
    solved: number;
    total: number;
    acceptance: number;
  };
  medium: {
    solved: number;
    total: number;
    acceptance: number;
  };
  hard: {
    solved: number;
    total: number;
    acceptance: number;
  };
}

export interface LeetCodeGraphQLResponse {
  data?: {
    allQuestionsCount: {
      difficulty: string;
      count: number;
    }[];
    matchedUser: {
      submitStats: {
        acSubmissionNum: {
          difficulty: string;
          count: number;
          submissions: number;
        }[];
        totalSubmissionNum: {
          difficulty: string;
          count: number;
          submissions: number;
        }[];
      };
    } | null;
  };
  errors?: { message: string }[];
}
