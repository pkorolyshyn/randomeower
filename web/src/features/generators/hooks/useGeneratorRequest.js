"use client";

import { useCallback, useState } from "react";

export default function useGeneratorRequest() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const begin = useCallback(() => {
    setError(null);
    setStatus("loading");
  }, []);
  const markEmpty = useCallback(() => setStatus("empty"), []);
  const finish = useCallback(
    () => setStatus((current) => (current === "loading" ? "idle" : current)),
    [],
  );

  const run = useCallback(
    async (operation, { onError } = {}) => {
      begin();

      try {
        return await operation();
      } catch (error) {
        onError?.(error);
        setError(error);
        setStatus("error");
        return undefined;
      } finally {
        finish();
      }
    },
    [begin, finish],
  );

  return {
    status,
    error,
    isLoading: status === "loading",
    isEmpty: status === "empty",
    isError: status === "error",
    markEmpty,
    run,
  };
}
