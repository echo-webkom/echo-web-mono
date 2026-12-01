import { BentoBox } from "@/app/(default)/hjem/_components/bento-box";
import { cn } from "@/utils/cn";

import { unoWithAdmin } from "../api/server";

export const LEADERBOARD_ID = "3293269";
export const YEAR = "2026";
export const LEADERBOARD_URL = `https://adventofcode.com/${YEAR}/leaderboard/private/view/${LEADERBOARD_ID}`;

const formatStarTimestamp = (timestamp: number) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleString("no-NO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Oslo",
  });
};

const MAX_ITEMS = 16;

/**
 * Display the leaderboard for echo's private Advent of Code leaderboard.
 * Make sure that the environment variable `AOC_SESSION_COOKIE` is set, or
 * else it won't be able to fetch the leaderobard.
 */
type AocLeaderboardProps = {
  className?: string;
};

export const AocLeaderboard = async ({ className }: AocLeaderboardProps) => {
  const rows = (await unoWithAdmin.adventOfCode.leaderboard()).slice(0, MAX_ITEMS);

  if (!rows) {
    return (
      <div>
        <h1>Failed to fetch leaderboard</h1>
      </div>
    );
  }

  return (
    <BentoBox
      title={`Advent of Code ${YEAR}`}
      href={LEADERBOARD_URL}
      className={cn(
        "relative h-full max-h-100 w-full overflow-hidden rounded-lg border border-[#298a08] bg-[#0f0f23] p-4 font-mono text-xs text-white sm:text-sm lg:text-base",
        className,
      )}
    >
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden">
        <p className="wrap-break-words mb-4 text-gray-400">
          Bli med på {LEADERBOARD_ID}-fc78f7d2 her:{" "}
          <a
            href={`https://adventofcode.com/${YEAR}/leaderboard/private`}
            className="break-all underline"
          >
            https://adventofcode.com/{YEAR}/leaderboard/private
          </a>
        </p>

        <ol className="flex min-h-0 flex-1 flex-wrap content-between gap-x-4 gap-y-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {rows.map((user, i) => {
            return (
              <li
                key={user.id}
                className="flex w-full min-w-0 items-center gap-2 lg:w-[calc(50%-0.5rem)]"
              >
                <span className="w-5 shrink-0 text-left text-gray-500">{i + 1}.</span>
                <span className="w-6 shrink-0 text-left">{user.localScore}</span>
                <div className="flex shrink-0 items-center text-base">
                  {Array.from({ length: 12 }).map((_, j) => {
                    const dayInfo = user.days[j + 1];
                    const completed = dayInfo?.stars ?? 0;

                    let tooltipText = "";
                    if (completed === 2 && dayInfo?.star1Ts && dayInfo?.star2Ts) {
                      tooltipText = `⭐  ${formatStarTimestamp(dayInfo.star1Ts)}\n⭐⭐ ${formatStarTimestamp(dayInfo.star2Ts)}`;
                    } else if (completed === 1 && dayInfo?.star1Ts) {
                      tooltipText = `⭐ ${formatStarTimestamp(dayInfo.star1Ts)}`;
                    }

                    return (
                      <span
                        key={j}
                        className={cn("text-[#0f0f23]", {
                          "text-yellow-400": completed === 2,
                          "text-blue-700": completed === 1,
                        })}
                        title={tooltipText}
                      >
                        *
                      </span>
                    );
                  })}
                </div>
                <span className="min-w-0 flex-1 truncate">{user.name}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </BentoBox>
  );
};
