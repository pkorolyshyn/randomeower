import "@testing-library/jest-dom/vitest";
import React from "react";
import { vi } from "vitest";

// --- jsdom polyfills required by Ant Design ---------------------------------

window.matchMedia = vi.fn().mockImplementation((query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
}));

globalThis.ResizeObserver = class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
};

window.scrollTo = vi.fn();
Element.prototype.scrollIntoView = vi.fn();

if (typeof AbortSignal.timeout !== "function") {
  AbortSignal.timeout = (milliseconds) => {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), milliseconds);
    return controller.signal;
  };
}

// --- Next.js runtime mocks ---------------------------------------------------
// These modules require the Next.js build pipeline or server runtime and are
// replaced with minimal equivalents for component tests.

vi.mock("next/font/google", () => ({
  Karla: () => ({ className: "font-body", variable: "--font-body" }),
}));

vi.mock("next/font/local", () => ({
  default: () => ({ className: "font-brand", variable: "--font-brand" }),
}));

vi.mock("next/image", () => ({
  default: ({ src, alt = "", fill, priority, sizes, ...props }) =>
    React.createElement("img", { src, alt, ...props }),
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }) =>
    React.createElement("a", { href, ...props }, children),
}));

vi.mock("next/script", () => ({
  default: ({ children, strategy, ...props }) =>
    React.createElement("script", props, children),
}));

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/"),
  useRouter: vi.fn(() => ({ push: vi.fn(), replace: vi.fn() })),
  useServerInsertedHTML: vi.fn(),
}));

vi.mock("next-cloudinary", () => ({
  CldImage: ({ src, alt = "", priority, ...props }) =>
    React.createElement("img", { src, alt, ...props }),
  getCldImageUrl: ({ src }) => `https://res.cloudinary.com/test/${src}`,
}));
