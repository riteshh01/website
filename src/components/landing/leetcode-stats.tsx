"use client";

import Link from "next/link";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { useLeetCodeStats } from "@/hooks/use-leetcode-stats";
import { cn } from "@/lib/utils";

interface LeetCodeStatsProps {
  username: string;
}

export function LeetCodeStats({ username }: LeetCodeStatsProps) {
  const { data, loading, error } = useLeetCodeStats(username);

  return (
    <Container>
      <SectionHeading title="LeetCode Progress" uppercase />
      <div className="animate-in-up-on-view">
        {loading && (
          <div className="flex h-32 items-center justify-center text-[11px] font-medium tracking-wider text-secondary uppercase">
            Loading...
          </div>
        )}

        {error && (
          <div className="flex h-32 items-center justify-center text-[11px] font-medium tracking-wider text-red-500">
            {error}
          </div>
        )}

        {!loading && !error && !data && (
          <div className="flex h-32 items-center justify-center text-[11px] font-medium tracking-wider text-secondary uppercase">
            No data available
          </div>
        )}

        {!loading && !error && data && (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6 md:gap-12">
              {/* Total Solved Section */}
              <div className="flex flex-col items-start justify-center">
                <span className="text-[11px] font-medium tracking-wider text-secondary uppercase mb-2">
                  Total Solved
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{data.totalSolved}</span>
                  <span className="text-xs font-medium text-secondary">
                    / {data.totalQuestions}
                  </span>
                </div>
              </div>

              {/* Difficulties Section */}
              <div className="flex-1 space-y-4">
                <DifficultyRow
                  label="Easy"
                  solved={data.easy.solved}
                  total={data.easy.total}
                  acceptance={data.easy.acceptance}
                  colorClass="bg-[#00b8a3]"
                  textClass="text-[#00b8a3]"
                />
                <DifficultyRow
                  label="Medium"
                  solved={data.medium.solved}
                  total={data.medium.total}
                  acceptance={data.medium.acceptance}
                  colorClass="bg-[#ffc01e]"
                  textClass="text-[#ffc01e]"
                />
                <DifficultyRow
                  label="Hard"
                  solved={data.hard.solved}
                  total={data.hard.total}
                  acceptance={data.hard.acceptance}
                  colorClass="bg-[#ff375f]"
                  textClass="text-[#ff375f]"
                />
              </div>
            </div>

            <Link
              href={`https://leetcode.com/u/${username}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-[11px] text-secondary transition-colors hover:text-foreground"
            >
              @{username}
            </Link>
          </div>
        )}
      </div>
    </Container>
  );
}

interface DifficultyRowProps {
  label: string;
  solved: number;
  total: number;
  acceptance: number;
  colorClass: string;
  textClass: string;
}

function DifficultyRow({
  label,
  solved,
  total,
  acceptance,
  colorClass,
  textClass,
}: DifficultyRowProps) {
  const percentage = total > 0 ? (solved / total) * 100 : 0;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between text-[11px] font-medium tracking-wider">
        <span className={cn("uppercase", textClass)}>{label}</span>
        <div className="flex items-center gap-3">
          <span className="text-foreground">
            {solved} <span className="text-secondary">/ {total}</span>
          </span>
          <span className="text-secondary">Acc. {acceptance}%</span>
        </div>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-[3px] bg-foreground/[0.06] dark:bg-foreground/[0.08]">
        <div
          className={cn("h-full rounded-[3px] transition-all duration-1000", colorClass)}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
