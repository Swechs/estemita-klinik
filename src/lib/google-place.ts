import { clinicConfig } from "@/lib/site-config";

export interface GooglePlaceReview {
  authorName: string;
  rating: number;
  text: string;
  relativeTimeDescription: string;
}

export interface GooglePlaceData {
  name: string;
  rating: number;
  userRatingsTotal: number;
  reviews: GooglePlaceReview[];
  formattedAddress: string;
  mapsUri: string;
}

export async function fetchGooglePlaceData(): Promise<GooglePlaceData | null> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return null;
  }

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,user_ratings_total,reviews,formatted_address,url&language=tr&key=${apiKey}`,
      { next: { revalidate: 86400 } } // Revalidate daily
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();

    if (data.status !== "OK" || !data.result) {
      return null;
    }

    const result = data.result;

    return {
      name: result.name || clinicConfig.name,
      rating: result.rating || 0,
      userRatingsTotal: result.user_ratings_total || 0,
      reviews: (result.reviews || [])
        .filter(
          (r: { rating: number; text: string }) =>
            r.rating >= 4 && r.text?.length > 10
        )
        .slice(0, 4)
        .map(
          (r: {
            author_name: string;
            rating: number;
            text: string;
            relative_time_description: string;
          }) => ({
            authorName: r.author_name,
            rating: r.rating,
            text: r.text,
            relativeTimeDescription: r.relative_time_description,
          })
        ),
      formattedAddress: result.formatted_address || clinicConfig.address,
      mapsUri: result.url || clinicConfig.googleMapsUrl,
    };
  } catch {
    return null;
  }
}
