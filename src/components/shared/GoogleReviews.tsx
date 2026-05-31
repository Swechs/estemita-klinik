"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import { clinicConfig } from "@/lib/site-config";

interface Review {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
}

interface PlaceData {
  rating: number;
  user_ratings_total: number;
  reviews: Review[];
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} yıldız`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`size-4 ${
            i < rating
              ? "fill-primary text-primary"
              : "fill-gray-200 text-gray-200"
          }`}
        />
      ))}
    </div>
  );
}

function ReviewSkeleton() {
  return (
    <div className="space-y-6">
      {Array.from({ length: 3 }, (_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-gray-100 bg-white p-6 animate-pulse"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="size-10 rounded-full bg-gray-200" />
            <div className="space-y-2">
              <div className="h-4 w-24 rounded bg-gray-200" />
              <div className="h-3 w-16 rounded bg-gray-200" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full rounded bg-gray-200" />
            <div className="h-3 w-3/4 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}

function GoogleMapsCTA() {
  return (
    <div className="text-center py-8">
      <p className="text-luxury-gray mb-4">
        Müşterilerimizin deneyimlerini Google Haritalar üzerinden inceleyebilirsiniz.
      </p>
      <a
        href={clinicConfig.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-white border-2 border-primary px-6 py-3 font-medium text-primary transition-all duration-300 hover:bg-primary hover:text-white hover:scale-[1.02]"
      >
        <ExternalLink className="size-5" />
        Google Haritalar&apos;da Görüntüle
      </a>
    </div>
  );
}

export function GoogleReviews() {
  const [data, setData] = useState<PlaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchReviews() {
      try {
        const res = await fetch("/api/google-reviews");
        const json = await res.json();

        if (json.data) {
          setData(json.data);
        } else {
          setError(true);
        }
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  if (loading) {
    return <ReviewSkeleton />;
  }

  if (error || !data) {
    return <GoogleMapsCTA />;
  }

  if (!data.reviews || data.reviews.length === 0) {
    return <GoogleMapsCTA />;
  }

  return (
    <div>
      {/* Overall rating */}
      <div className="flex items-center gap-3 mb-8">
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-luxury-charcoal">
            {data.rating.toFixed(1)}
          </span>
          <StarRating rating={Math.round(data.rating)} />
        </div>
        <span className="text-luxury-gray">
          ({data.user_ratings_total} değerlendirme)
        </span>
      </div>

      {/* Review cards */}
      <div className="space-y-4">
        {data.reviews.map((review, index) => (
          <div
            key={index}
            className="rounded-2xl border border-gray-100 bg-white p-6 transition-shadow duration-300 hover:shadow-md"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                {review.author_name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-luxury-charcoal">
                  {review.author_name}
                </p>
                <p className="text-xs text-luxury-gray">
                  {review.relative_time_description}
                </p>
              </div>
            </div>

            <StarRating rating={review.rating} />

            {review.text && (
              <p className="mt-3 text-luxury-gray leading-relaxed line-clamp-4">
                {review.text}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* View all link */}
      <div className="mt-6 text-center">
        <a
          href={clinicConfig.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors duration-200 hover:text-primary-light"
        >
          <ExternalLink className="size-4" />
          Tüm Değerlendirmeleri Görüntüle
        </a>
      </div>
    </div>
  );
}

