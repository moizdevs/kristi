"use client";

import { useEffect, useState } from "react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusMessage from "@/components/ui/StatusMessage";
import CollectionCard from "@/components/CollectionCard";

const gridClass = "grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6";

const CollectionSkeleton = () => (
  <div className="aspect-3/4 animate-shimmer rounded-sm bg-line" />
);

const Collections = () => {
  const [collections, setCollections] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error

  const fetchCollections = async () => {
    setStatus("loading");
    try {
      const res = await fetch("/api/collections");
      if (!res.ok) throw new Error(`Failed with status ${res.status}`);
      const data = await res.json();

      const parsed = Array.isArray(data)
        ? data
        : Array.isArray(data?.collections)
        ? data.collections
        : Array.isArray(data?.data)
        ? data.data
        : [];

      setCollections(parsed);
      setStatus(parsed.length > 0 ? "success" : "empty");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  useEffect(() => {
    fetchCollections();
  }, []);

  return (
    <Section aria-labelledby="collections-heading">
      <SectionHeading
        id="collections-heading"
        eyebrow="Browse by category"
        title="Shop by collection"
      />

      {status === "loading" && (
        <div className={gridClass} aria-busy="true">
          {Array.from({ length: 4 }).map((_, i) => (
            <CollectionSkeleton key={i} />
          ))}
        </div>
      )}

      {status === "error" && (
        <StatusMessage
          kind="error"
          message="Collections could not be loaded. Check your connection and try again."
          onRetry={fetchCollections}
        />
      )}

      {status === "empty" && <StatusMessage message="No collections available yet." />}

      {status === "success" && (
        <div className={gridClass}>
          {collections.map((collection) => (
            <CollectionCard key={collection._id} collection={collection} />
          ))}
        </div>
      )}
    </Section>
  );
};

export default Collections;
