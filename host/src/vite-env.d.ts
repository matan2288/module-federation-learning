/// <reference types="vite/client" />

declare module "remote/HelloWorld" {
  import type { ComponentType } from "react";
  const HelloWorld: ComponentType;
  export default HelloWorld;
}
