import { getSafeExternalUrl } from "@/shared/utils/externalUrls";

// IGDB website type ids (https://api-docs.igdb.com/#website-type) the game
// result can render, in display order.
const SUPPORTED_WEBSITES = [
  {
    type: 1,
    name: "Official Website",
    icon: "/game-website-icons/official-website.png",
  },
  {
    type: 2,
    name: "Community Wiki",
    icon: "/game-website-icons/community-wiki.png",
  },
  { type: 5, name: "Twitter", icon: "/game-website-icons/twitter.png" },
  { type: 6, name: "Twitch", icon: "/game-website-icons/twitch.png" },
  { type: 9, name: "YouTube", icon: "/game-website-icons/youtube.png" },
  { type: 13, name: "Steam", icon: "/game-website-icons/steam.png" },
  { type: 14, name: "Reddit", icon: "/game-website-icons/reddit.png" },
  { type: 16, name: "Epic Games", icon: "/game-website-icons/epic-games.png" },
  { type: 17, name: "GOG", icon: "/game-website-icons/gog.png" },
  { type: 18, name: "Discord", icon: "/game-website-icons/discord.png" },
];

export function getRelatedGameWebsites(websites) {
  if (!Array.isArray(websites)) {
    return [];
  }

  return SUPPORTED_WEBSITES.flatMap((supported) => {
    const url = websites
      .filter((website) => website?.type === supported.type)
      .map((website) => getSafeExternalUrl(website.url))
      .find(Boolean);

    return url ? [{ ...supported, url }] : [];
  });
}
