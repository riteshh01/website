export const LEETCODE_GRAPHQL_ENDPOINT = "https://leetcode.com/graphql/";

export const LEETCODE_USER_SESSION_PROGRESS_QUERY = `
  query userSessionProgress($username: String!) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      submitStats {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
        totalSubmissionNum {
          difficulty
          count
          submissions
        }
      }
    }
  }
`;
