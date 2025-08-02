"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { getQuotes, type Quote } from "@/lib/getQuotes";
import { Skeleton } from "../ui/skeleton";

export default function Quotes() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchQuotes() {
      try {
        const quotes = await getQuotes();
        if (quotes.length > 0) {
          const random = Math.floor(Math.random() * quotes.length);
          setQuote(quotes[random] ?? null);
        }
      } finally {
        setLoading(false);
      }
    }

    void fetchQuotes();
  }, []);

  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 dark:border-blue-800 dark:from-blue-900/20 dark:to-blue-800/20">
          <CardContent className="p-12 text-center">
            {loading ? (
              <>
                <Skeleton className="mx-auto mb-6 h-6 w-20 bg-blue-200 dark:bg-blue-900" />
                <Skeleton className="mx-auto h-8 w-full max-w-xl" />
              </>
            ) : (
              <>
                <div className="mb-6 text-4xl text-blue-600">&quot;</div>
                <blockquote className="mb-6 text-xl leading-relaxed font-medium lg:text-2xl">
                  {quote?.text}
                </blockquote>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
