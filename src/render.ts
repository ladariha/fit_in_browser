import { render as renderComponent, type RenderResult } from "@testing-library/react";
import type { JSX } from "react";

export const render = (component: JSX.Element): RenderResult => {
  return renderComponent(component);
};
