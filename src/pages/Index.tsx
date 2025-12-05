import { useState } from "react";
import SearchSection from "@/components/SearchSection";
import ProductGrid from "@/components/ProductGrid";
import { products, Product } from "@/data/products";
import { toast } from "@/hooks/use-toast";

const OPENAI_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || import.meta.env.VITE_OPENAI_API_KEY || "";

const Index = () => {
  const [displayedProducts, setDisplayedProducts] = useState<Product[]>(products);
  const [isLoading, setIsLoading] = useState(false);
  const [isFiltered, setIsFiltered] = useState(false);

  const handleRecommendation = async (query: string) => {
    if (!OPENAI_API_KEY) {
      toast({
        title: "API Key Required",
        description: "Please set VITE_OPENROUTER_API_KEY in your environment variables.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const productContext = products.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        category: p.category,
        description: p.description,
      }));

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "HTTP-Referer": window.location.origin, // Required by OpenRouter
          "X-Title": "TechFind", // Optional
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages: [
            {
              role: "system",
              content: `You are a product recommendation assistant. Given a user query and a list of products, return ONLY a JSON array of product IDs that match the user's preferences. Consider price, category, and features mentioned in descriptions. Return format: ["1", "2", "3"] - just the array, nothing else.`,
            },
            {
              role: "user",
              content: `User query: "${query}"\n\nAvailable products:\n${JSON.stringify(productContext, null, 2)}\n\nReturn only the JSON array of matching product IDs.`,
            },
          ],
          temperature: 0.3,
          max_tokens: 100,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to get recommendations");
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content?.trim();

      // Parse the response - expect a JSON array of IDs
      let recommendedIds: string[] = [];
      try {
        recommendedIds = JSON.parse(content);
      } catch {
        // Try to extract array from response if it's wrapped in text
        const match = content.match(/\[.*\]/);
        if (match) {
          recommendedIds = JSON.parse(match[0]);
        }
      }

      if (recommendedIds.length > 0) {
        const filtered = products.filter((p) => recommendedIds.includes(p.id));
        setDisplayedProducts(filtered);
        setIsFiltered(true);
        toast({
          title: "Recommendations Ready",
          description: `Found ${filtered.length} products matching your criteria.`,
        });
      } else {
        setDisplayedProducts([]);
        setIsFiltered(true);
        toast({
          title: "No Matches",
          description: "No products matched your criteria. Try a different search.",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      toast({
        title: "Error",
        description: "Failed to get recommendations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setDisplayedProducts(products);
    setIsFiltered(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container py-8 space-y-10">
        <SearchSection
          onSearch={handleRecommendation}
          onReset={handleReset}
          isLoading={isLoading}
        />
        <ProductGrid products={displayedProducts} isFiltered={isFiltered} />
      </main>
    </div>
  );
};

export default Index;
