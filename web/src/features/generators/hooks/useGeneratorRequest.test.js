import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import useGeneratorRequest from "./useGeneratorRequest";

describe("useGeneratorRequest", () => {
  it("starts idle", () => {
    const { result } = renderHook(() => useGeneratorRequest());

    expect(result.current.isLoading).toBe(false);
    expect(result.current.isEmpty).toBe(false);
    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it("returns the operation result and goes back to idle", async () => {
    const { result } = renderHook(() => useGeneratorRequest());

    let value;
    await act(async () => {
      value = await result.current.run(async () => "payload");
    });

    expect(value).toBe("payload");
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isError).toBe(false);
  });

  it("is loading while the operation runs", async () => {
    const { result } = renderHook(() => useGeneratorRequest());

    let release;
    const gate = new Promise((resolve) => {
      release = resolve;
    });

    let pending;
    act(() => {
      pending = result.current.run(() => gate);
    });

    expect(result.current.isLoading).toBe(true);

    await act(async () => {
      release("done");
      await pending;
    });

    expect(result.current.isLoading).toBe(false);
  });

  it("keeps the empty state set during the run", async () => {
    const { result } = renderHook(() => useGeneratorRequest());

    await act(async () => {
      await result.current.run(async () => {
        result.current.markEmpty();
      });
    });

    expect(result.current.isEmpty).toBe(true);
    expect(result.current.isLoading).toBe(false);
  });

  it("captures errors and notifies onError", async () => {
    const { result } = renderHook(() => useGeneratorRequest());
    const failure = new Error("boom");
    const onError = vi.fn();

    let value;
    await act(async () => {
      value = await result.current.run(
        async () => {
          throw failure;
        },
        { onError },
      );
    });

    expect(value).toBeUndefined();
    expect(onError).toHaveBeenCalledWith(failure);
    expect(result.current.isError).toBe(true);
    expect(result.current.error).toBe(failure);
  });

  it("clears the previous error when a new run begins", async () => {
    const { result } = renderHook(() => useGeneratorRequest());

    await act(async () => {
      await result.current.run(async () => {
        throw new Error("first");
      });
    });

    expect(result.current.isError).toBe(true);

    await act(async () => {
      await result.current.run(async () => "fine");
    });

    expect(result.current.isError).toBe(false);
    expect(result.current.error).toBeNull();
  });
});
