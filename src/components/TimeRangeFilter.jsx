import { Clock } from "lucide-react";
import clsx from "clsx";

const timeRanges = [
    {
        value: "short_term",
        label: "Last 4 Weeks",
        description: "Recent favorites"
    },
    {
        value: "medium_term",
        label: "Last 6 Months",
        description: "Current favorites"
    },
    {
        value: "long_term",
        label: "All Time",
        description: "Lifetime favorites"
    }
];

const TimeRangeFilter = ({ selectedRange, onRangeChange }) => {
    return (
        <div className="flex items-center gap-2">
            {timeRanges.map((range) => (
                <button
                    key={range.value}
                    onClick={() => onRangeChange(range.value)}
                    className={clsx(
                        "px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 border",
                        selectedRange === range.value
                            ? "bg-green-500 text-black border-green-500 shadow-lg shadow-green-500/20"
                            : "bg-[#1a1a1a] text-gray-300 border-neutral-800 hover:bg-[#282828] hover:border-neutral-600"
                    )}
                >
                    <div className="flex items-center gap-2">
                        {selectedRange === range.value && <Clock size={14} />}
                        <span>{range.label}</span>
                    </div>
                </button>
            ))}
        </div>
    );
};

export default TimeRangeFilter;