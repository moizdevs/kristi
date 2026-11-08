"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import IconButton from "@/components/navbar/IconButton";

/**
 * Product search. Mounted only while open, so its state resets every time it
 * closes. Behaviour is unchanged: a debounced request to /api/products,
 * filtered by title on the client.
 */
const SearchOverlay = ({ onClose }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);

  const handleSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    setSearchLoading(true);
    setSearchError(null);
    try {
      const response = await fetch(
        `/api/products?q=${encodeURIComponent(query)}`,
      );
      if (!response.ok) throw new Error("Failed to fetch products");
      const data = await response.json();
      const products = Array.isArray(data) ? data : data.products || [];
      const filtered = products.filter((product) =>
        product.title.toLowerCase().includes(query.toLowerCase()),
      );
      setSearchResults(filtered);
    } catch (err) {
      setSearchError("Search failed. " + err.message);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  useEffect(() => {
    const debounceTimer = setTimeout(() => handleSearch(searchQuery), 300);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  return (
    <div
      className="fixed inset-0 z-50 flex animate-fade-up items-start justify-center bg-ink/40 px-4 pt-16 backdrop-blur-sm motion-reduce:animate-none md:pt-24"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-label="Search products"
        className="w-full max-w-3xl rounded-sm border border-line bg-cream p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line pb-2">
          <HugeiconsIcon icon={Search01Icon} size={20} className="ml-2 shrink-0 text-muted" />
          <input
            type="text"
            placeholder="Search products"
            aria-label="Search products"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
            className="flex-1 bg-transparent py-2 text-base"
          />
          <IconButton label="Close search" onClick={onClose}>
            <HugeiconsIcon icon={Cancel01Icon} size={20} />
          </IconButton>
        </div>

        <div className="pt-4">
          {searchLoading ? (
            <p className="body-6 p-2 text-muted">Searching…</p>
          ) : searchError ? (
            <p className="body-6 p-2 text-red-700">{searchError}</p>
          ) : searchResults.length > 0 ? (
            <ul className="grid max-h-80 grid-cols-2 gap-4 overflow-y-auto md:grid-cols-4">
              {searchResults.map((product) => (
                <li key={product._id}>
                  <Link
                    href={`/product/${product._id}`}
                    onClick={onClose}
                    className="group flex flex-col gap-2"
                  >
                    <span className="block aspect-3/4 overflow-hidden rounded-sm bg-line">
                      <img
                        src={product.images?.[0]}
                        alt=""
                        className="size-full object-cover object-top transition-transform duration-500 ease-luxe group-hover:scale-105"
                      />
                    </span>
                    <span className="title-4 line-clamp-2">{product.title}</span>
                    <span className="caption-2 text-muted">Rs. {product.price}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : searchQuery ? (
            <p className="body-6 p-2 text-muted">No products found.</p>
          ) : (
            <p className="body-6 p-2 text-muted">Type to search the collection.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
