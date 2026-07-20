"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export default function useClipboard(options = 2000) {
  const { timeout, multiple } =
    typeof options === "number"
      ? { timeout: options, multiple: false }
      : { timeout: 2000, multiple: false, ...options };

  const timeoutRefs = useRef(new Map());
  const [copiedValue, setCopiedValue] = useState(null);
  const [copiedValues, setCopiedValues] = useState([]);

  const copy = useCallback(
    async (value, key = value) => {
      if (value === null || value === undefined) {
        return false;
      }

      try {
        await navigator.clipboard.writeText(String(value));
      } catch {
        return false;
      }

      if (multiple) {
        setCopiedValues((current) =>
          current.includes(key) ? current : [...current, key],
        );
      } else {
        setCopiedValue(key);
      }

      const currentTimeout = timeoutRefs.current.get(key);
      if (currentTimeout) {
        clearTimeout(currentTimeout);
      }

      const timeoutId = setTimeout(() => {
        if (multiple) {
          setCopiedValues((current) => current.filter((item) => item !== key));
        } else {
          setCopiedValue((current) => (current === key ? null : current));
        }
        timeoutRefs.current.delete(key);
      }, timeout);

      timeoutRefs.current.set(key, timeoutId);
      return true;
    },
    [multiple, timeout],
  );

  const clear = useCallback(() => {
    timeoutRefs.current.forEach(clearTimeout);
    timeoutRefs.current.clear();
    setCopiedValue(null);
    setCopiedValues([]);
  }, []);

  useEffect(() => {
    const timeouts = timeoutRefs.current;

    return () => {
      timeouts.forEach(clearTimeout);
      timeouts.clear();
    };
  }, []);

  return {
    copiedValue,
    copiedValues,
    clear,
    copy,
    isCopied: (key) =>
      multiple ? copiedValues.includes(key) : copiedValue === key,
  };
}
