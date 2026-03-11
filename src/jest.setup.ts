// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

import { TextEncoder, TextDecoder } from "util";

// Polyfill for TextEncoder
if (typeof global.TextEncoder === "undefined") {
  global.TextEncoder = TextEncoder;
}
if (typeof window.TextEncoder === "undefined") {
  window.TextEncoder = global.TextEncoder;
}

// Polyfill for TextDecoder
if (typeof global.TextDecoder === "undefined") {
  global.TextDecoder = TextDecoder as typeof globalThis.TextDecoder;
}
if (typeof window.TextDecoder === "undefined") {
  window.TextDecoder = global.TextDecoder;
}
