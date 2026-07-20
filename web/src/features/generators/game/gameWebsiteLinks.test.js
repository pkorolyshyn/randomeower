import { describe, expect, it } from "vitest";
import { getRelatedGameWebsites } from "./gameWebsiteLinks";

describe("getRelatedGameWebsites", () => {
  it("maps supported website types to labeled icon links in display order", () => {
    expect(
      getRelatedGameWebsites([
        { type: 18, url: "https://discord.gg/game" },
        { type: 1, url: "https://game.example.com" },
        { type: 16, url: "https://store.epicgames.com/game" },
      ]),
    ).toEqual([
      {
        type: 1,
        name: "Official Website",
        icon: "/game-website-icons/official-website.png",
        url: "https://game.example.com/",
      },
      {
        type: 16,
        name: "Epic Games",
        icon: "/game-website-icons/epic-games.png",
        url: "https://store.epicgames.com/game",
      },
      {
        type: 18,
        name: "Discord",
        icon: "/game-website-icons/discord.png",
        url: "https://discord.gg/game",
      },
    ]);
  });

  it("ignores unsupported types, unsafe URLs, and duplicate links", () => {
    expect(
      getRelatedGameWebsites([
        { type: 4, url: "https://facebook.com/game" },
        { type: 13, url: "javascript:alert(1)" },
        { type: 14, url: "https://reddit.com/r/game" },
        { type: 14, url: "https://reddit.com/r/duplicate" },
      ]),
    ).toEqual([
      {
        type: 14,
        name: "Reddit",
        icon: "/game-website-icons/reddit.png",
        url: "https://reddit.com/r/game",
      },
    ]);
  });

  it("returns an empty list when websites are missing", () => {
    expect(getRelatedGameWebsites(undefined)).toEqual([]);
    expect(getRelatedGameWebsites([])).toEqual([]);
  });
});
