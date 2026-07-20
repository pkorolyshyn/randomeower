import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import useClipboard from "./useClipboard";

let writeText;

beforeEach(() => {
  vi.useFakeTimers();
  writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
});

afterEach(() => {
  vi.useRealTimers();
});

describe("useClipboard (single mode)", () => {
  it("copies a value and marks it as copied", async () => {
    const { result } = renderHook(() => useClipboard());

    await act(async () => {
      await expect(result.current.copy("hello")).resolves.toBe(true);
    });

    expect(writeText).toHaveBeenCalledWith("hello");
    expect(result.current.copiedValue).toBe("hello");
    expect(result.current.isCopied("hello")).toBe(true);
  });

  it("clears the copied state after the timeout", async () => {
    const { result } = renderHook(() => useClipboard(500));

    await act(async () => {
      await result.current.copy("hello");
    });

    act(() => {
      vi.advanceTimersByTime(501);
    });

    expect(result.current.copiedValue).toBeNull();
  });

  it("returns false when there is nothing to copy", async () => {
    const { result } = renderHook(() => useClipboard());

    await act(async () => {
      await expect(result.current.copy(null)).resolves.toBe(false);
    });

    expect(writeText).not.toHaveBeenCalled();
  });

  it("returns false when the clipboard write fails", async () => {
    writeText.mockRejectedValue(new Error("denied"));
    const { result } = renderHook(() => useClipboard());

    await act(async () => {
      await expect(result.current.copy("hello")).resolves.toBe(false);
    });

    expect(result.current.copiedValue).toBeNull();
  });
});

describe("useClipboard (multiple mode)", () => {
  it("tracks several copied keys at once", async () => {
    const { result } = renderHook(() => useClipboard({ multiple: true }));

    await act(async () => {
      await result.current.copy("+1 111", 0);
      await result.current.copy("+1 222", 1);
    });

    expect(result.current.copiedValues).toEqual([0, 1]);
    expect(result.current.isCopied(0)).toBe(true);
    expect(result.current.isCopied(2)).toBe(false);
  });

  it("clear() resets all copied state", async () => {
    const { result } = renderHook(() => useClipboard({ multiple: true }));

    await act(async () => {
      await result.current.copy("value", 0);
    });

    act(() => {
      result.current.clear();
    });

    expect(result.current.copiedValues).toEqual([]);
  });
});
