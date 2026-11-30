"use client";

import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Star, MessageSquare } from "lucide-react";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reviews");
      const data = await res.json();
      if (data.reviews) setReviews(data.reviews);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white">Customer Feedback & Reviews</h1>
        <p className="text-xs text-gray-400">Post-job customer ratings, satisfaction feedback, and quality audit scores.</p>
      </div>

      <Card glow="purple">
        <CardHeader>
          <CardTitle>Customer Ratings Log</CardTitle>
          <Badge variant="purple">{reviews.length} Reviews Collected</Badge>
        </CardHeader>

        {loading ? (
          <p className="text-xs text-gray-400 py-6">Loading reviews...</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div key={r.id} className="p-4 rounded-xl bg-ubm-dark-950 border border-ubm-dark-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{r.customer?.name}</span>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < r.rating ? "text-amber-400 fill-amber-400" : "text-gray-600"}`}
                      />
                    ))}
                  </div>
                </div>

                <p className="text-xs text-gray-300 italic">"{r.comment || "No comment left."}"</p>
                <span className="text-[10px] text-gray-500 block">{new Date(r.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
