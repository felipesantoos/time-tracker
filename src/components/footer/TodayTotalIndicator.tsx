import { useTimeEntries } from "../../contexts/TimeEntriesContext";
import { formatTime } from "../../lib/utils";

export default function TodayTotalIndicator() {
  const { getTotalTimeToday } = useTimeEntries();
  const totalSeconds = getTotalTimeToday();

  return (
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full bg-black" />
      <span className="text-black">
        Today: <span className="font-semibold">{formatTime(totalSeconds)}</span>
      </span>
    </div>
  );
}

