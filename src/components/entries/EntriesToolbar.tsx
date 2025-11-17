import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface EntriesToolbarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  filter: "all" | "today" | "week";
  onFilterChange: (filter: "all" | "today" | "week") => void;
}

export default function EntriesToolbar({
  searchTerm,
  onSearchChange,
  filter,
  onFilterChange,
}: EntriesToolbarProps) {
  const filters: Array<{ value: "all" | "today" | "week"; label: string }> = [
    { value: "all", label: "All time" },
    { value: "today", label: "Today" },
    { value: "week", label: "This week" },
  ];

  return (
    <div className="flex items-center gap-4 mb-6">
      {/* Search */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
        <Input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search entries..."
          className="pl-9 border-black/10"
        />
      </div>

      {/* Filter badges */}
      <div className="flex items-center gap-2">
        {filters.map((f) => (
          <Badge
            key={f.value}
            variant={filter === f.value ? "default" : "outline"}
            className={cn(
              "cursor-pointer transition-colors text-sm",
              filter === f.value && "bg-black text-white hover:bg-black/90 border-black"
            )}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </Badge>
        ))}
      </div>
    </div>
  );
}
