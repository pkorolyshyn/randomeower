"use client";

import React from "react";
import { createCache, extractStyle, StyleProvider } from "@ant-design/cssinjs";
import { ConfigProvider } from "antd";
import { useServerInsertedHTML } from "next/navigation";
import antdTheme from "./antdTheme";

export default function AntdRegistry({ children }) {
  const cache = React.useMemo(() => createCache(), []);
  const isServerInserted = React.useRef(false);

  useServerInsertedHTML(() => {
    if (isServerInserted.current) {
      return null;
    }

    isServerInserted.current = true;

    return (
      <style
        id="antd"
        dangerouslySetInnerHTML={{ __html: extractStyle(cache, true) }}
      />
    );
  });

  return (
    <StyleProvider cache={cache}>
      <ConfigProvider theme={antdTheme}>{children}</ConfigProvider>
    </StyleProvider>
  );
}
