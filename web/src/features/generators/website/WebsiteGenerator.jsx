"use client";

import { Select } from "antd";
import { useState } from "react";
import websitesCategories from "./data/websiteCategories.json";
import { getWebsite } from "./website.api";
import {
  GeneratorWorkspace,
  GeneratorControlsGrid,
  GeneratorField,
  GeneratorAction,
  GeneratorButton,
  GeneratorAsyncState,
} from "@/features/generators/components";
import { filterSelectByLabel } from "@/shared/utils/selectOptionHelpers";
import { getRandomArrayItem } from "@/shared/utils/randomSelection";
import { getSafeExternalUrl } from "@/shared/utils/externalUrls";
import useGeneratorRequest from "@/features/generators/hooks/useGeneratorRequest";

function getRandomWebsiteCategory() {
  const categoriesWithoutAll = websitesCategories.filter(
    (category) => category.value !== "All",
  );

  return getRandomArrayItem(categoriesWithoutAll).value;
}

function openWebsite(url) {
  const isTouchPrimaryDevice = window.matchMedia("(pointer: coarse)").matches;

  const target = isTouchPrimaryDevice ? "_self" : "_blank";
  const openedWindow = window.open(url, target);

  if (!openedWindow) {
    throw new Error("The browser blocked the website window");
  }

  if (target === "_blank") {
    openedWindow.opener = null;
  }
}

export default function WebsiteGenerator({ generator }) {
  const { isLoading, isEmpty, isError, markEmpty, run } = useGeneratorRequest();
  const [selectedWebsiteCategory, setSelectedWebsiteCategory] = useState("All");

  const handleWebsiteCategoryChange = (value) => {
    setSelectedWebsiteCategory(value);
  };

  const handleGetWebsiteClick = async () => {
    await run(async () => {
      const websiteCategory =
        selectedWebsiteCategory === "All"
          ? getRandomWebsiteCategory()
          : selectedWebsiteCategory;

      const websiteInfoResponse = await getWebsite(
        `${websiteCategory} websites`,
      );
      const websiteUrl = getSafeExternalUrl(
        websiteInfoResponse?.items?.[0]?.link,
      );

      if (websiteUrl) {
        openWebsite(websiteUrl);
      } else {
        markEmpty();
      }
    });
  };

  return (
    <>
      <GeneratorWorkspace
        title={generator.title}
        description={generator.description}
        hero={{
          backgroundImage: "/website-generator-background.webp",
        }}
        panel={{
          title: "Choose a website category",
          description: "Choose a category to guide the random website result.",
        }}
      >
        <GeneratorControlsGrid columns={1} className="mx-auto max-w-md">
          <GeneratorField label="Website category" htmlFor="websiteThemeInput">
            <Select
              showSearch
              className="!w-full"
              optionFilterProp="children"
              filterOption={filterSelectByLabel}
              onChange={handleWebsiteCategoryChange}
              options={websitesCategories}
              id="websiteThemeInput"
              defaultValue="All"
              virtual={false}
              getPopupContainer={(triggerNode) => triggerNode.parentElement}
            />
          </GeneratorField>
        </GeneratorControlsGrid>

        <GeneratorAction>
          <GeneratorButton
            onClick={handleGetWebsiteClick}
            disabled={isLoading}
            generatorId={generator.id}
          >
            Take me to a random website
          </GeneratorButton>
        </GeneratorAction>
      </GeneratorWorkspace>

      <GeneratorAsyncState
        isLoading={isLoading}
        isEmpty={isEmpty}
        isError={isError}
        loadingText="Searching for the best website..."
        errorMessage="We couldn't find a website right now. Please try again."
      />
    </>
  );
}
