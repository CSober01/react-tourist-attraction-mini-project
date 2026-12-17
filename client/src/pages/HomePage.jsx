
import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import AttractionList from "../components/AttractionList";
import useDebounce from "../hooks/useDebounce";

function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [attractions, setAttractions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchAttractions = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          `http://localhost:4001/trips?keywords=${encodeURIComponent(debouncedSearchTerm)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch attractions");
        }

        const result = await response.json();

        setAttractions(result.data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Error fetching attractions:", error);
          setError("ไม่สามารถโหลดข้อมูลสถานที่ท่องเที่ยวได้");
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchAttractions();

    return () => {
      controller.abort();
    };
  }, [debouncedSearchTerm]);


  const handleTagClick = (tag) => {
    setSearchTerm((previousTerm) => {
      const currentTerm = previousTerm.trim();

      const keywords = currentTerm
        ? currentTerm.split(/\s+/)
        : [];

      const tagWords = tag.split(/\s+/);

      const isAlreadyIncluded = keywords.some((_, index) => {
        return tagWords.every(
          (word, tagIndex) => keywords[index + tagIndex] === word
        );
      });

      if (isAlreadyIncluded) {
        return previousTerm;
      }

      return currentTerm
        ? `${currentTerm} ${tag}`
        : tag;
    });
  };


  return (
    <main className="min-h-screen bg-white px-4 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <h1 className="mb-8 text-center text-3xl font-bold text-sky-600">
          เที่ยวไหนดี
        </h1>

        {/* Search */}
        <div className="mb-8">
          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
        </div>

        {/* Results */}
        {isLoading ? (
          <p className="py-10 text-center text-gray-500">
            Loading...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-red-500">
            {error}
          </p>
        ) : attractions.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            ไม่พบสถานที่ท่องเที่ยว
          </p>
        ) : (
          <AttractionList
            attractions={attractions}
            onTagClick={handleTagClick}
          />
        )}
      </div>
    </main>
  );
}

export default HomePage;
