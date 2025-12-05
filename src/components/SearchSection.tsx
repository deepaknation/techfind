import { useState } from "react";
import { Search, Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface SearchSectionProps {
  onSearch: (query: string) => void;
  onReset: () => void;
  isLoading: boolean;
}

const SearchSection = ({ onSearch, onReset, isLoading }: SearchSectionProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  const handleReset = () => {
    setQuery("");
    onReset();
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      <div className="text-center space-y-2">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground">
          Find out the best smartphones
        </h1>
        <p className="text-muted-foreground">
          Just describe what you are looking for
        </p>
      </div>

      <div className="relative">
        <Textarea
          placeholder='Try: "I need a phone under $500"'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-h-[120px] pr-4 text-base resize-none bg-card border-border focus:border-primary"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSubmit();
            }
          }}
        />
      </div>

      <div className="flex gap-3 justify-center">
        <Button
          onClick={handleSubmit}
          disabled={isLoading || !query.trim()}
          size="lg"
          className="min-w-[140px]"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Searching...
            </>
          ) : (
            <>
              <Search className="w-4 h-4 mr-2" />
              Search
            </>
          )}
        </Button>
        <Button
          onClick={handleReset}
          variant="outline"
          size="lg"
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          Show All
        </Button>
      </div>
    </div>
  );
};

export default SearchSection;
