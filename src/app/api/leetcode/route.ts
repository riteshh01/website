import { NextRequest, NextResponse } from "next/server";
import { LEETCODE_GRAPHQL_ENDPOINT, LEETCODE_USER_SESSION_PROGRESS_QUERY } from "@/config/leetcode";
import { LeetCodeGraphQLResponse, LeetCodeStatsResponse } from "@/types/leetcode";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  if (!username) {
    return NextResponse.json(
      { error: "Username is required" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(LEETCODE_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: LEETCODE_USER_SESSION_PROGRESS_QUERY,
        variables: { username },
        operationName: "userSessionProgress",
      }),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch data from LeetCode" },
        { status: response.status }
      );
    }

    const json = (await response.json()) as LeetCodeGraphQLResponse;

    if (json.errors || !json.data || !json.data.matchedUser) {
      return NextResponse.json(
        { error: "User not found or LeetCode API error" },
        { status: 404 }
      );
    }

    const { allQuestionsCount, matchedUser } = json.data;
    const { acSubmissionNum, totalSubmissionNum } = matchedUser.submitStats;

    const getStats = (difficulty: string) => {
      const allCount = allQuestionsCount.find((item) => item.difficulty === difficulty)?.count || 0;
      const acStats = acSubmissionNum.find((item) => item.difficulty === difficulty);
      const totalStats = totalSubmissionNum.find((item) => item.difficulty === difficulty);

      const solved = acStats?.count || 0;
      const acceptedSubmissions = acStats?.submissions || 0;
      const totalSubmissions = totalStats?.submissions || 0;
      const acceptanceRaw = totalSubmissions > 0 ? (acceptedSubmissions / totalSubmissions) * 100 : 0;
      
      const acceptance = Math.round(acceptanceRaw * 10) / 10;

      return {
        solved,
        total: allCount,
        acceptance,
      };
    };

    const allStats = getStats("All");
    const easyStats = getStats("Easy");
    const mediumStats = getStats("Medium");
    const hardStats = getStats("Hard");

    const result: LeetCodeStatsResponse = {
      username,
      totalSolved: allStats.solved,
      totalQuestions: allStats.total,
      easy: easyStats,
      medium: mediumStats,
      hard: hardStats,
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("LeetCode API Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
