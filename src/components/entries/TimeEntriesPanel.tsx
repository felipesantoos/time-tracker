import EntriesHeader from "./EntriesHeader";
import EntriesToolbar from "./EntriesToolbar";
import EntriesList from "./EntriesList";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function TimeEntriesPanel() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"all" | "today" | "week">("all");

  return (
    <div className="flex-1 bg-white h-full">
      <div className="h-full flex flex-col">
        <div className="p-8 pb-0">
          <EntriesHeader />
          <EntriesToolbar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            filter={filter}
            onFilterChange={setFilter}
          />
        </div>
        <ScrollArea className="flex-1 px-8">
          <EntriesList searchTerm={searchTerm} filter={filter} />
        </ScrollArea>
      </div>
    </div>
  );
}
