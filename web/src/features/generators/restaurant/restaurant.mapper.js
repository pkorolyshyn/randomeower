import { getSafeExternalUrl } from "@/shared/utils/externalUrls";

export function mapRestaurantResponse(apiRestaurant) {
  return {
    name: apiRestaurant?.name || "",
    rating: apiRestaurant?.rating || 0,
    rankingSummary: apiRestaurant?.ranking_data?.ranking_string || "",
    reviewCount: apiRestaurant?.num_reviews || 0,
    subratings: apiRestaurant?.subratings
      ? Object.values(apiRestaurant.subratings)
      : [],
    priceLevel: apiRestaurant?.price_level || "",
    reviewsUrl: getSafeExternalUrl(apiRestaurant?.web_url) || "",
    address: apiRestaurant?.address_obj?.address_string || "",
    cuisine: apiRestaurant?.cuisine || [],
    phone: apiRestaurant?.phone || "",
    websiteUrl: getSafeExternalUrl(apiRestaurant?.website) || "",
    tripTypes: apiRestaurant?.trip_types || [],
    category: apiRestaurant?.category?.localized_name || "",
    weeklyHours: apiRestaurant?.hours?.weekday_text || [],
    timezone: apiRestaurant?.timezone || "",
  };
}
