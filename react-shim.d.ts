declare module "react" {
  export type FC<P = any> = (props: P) => any;
  export function useEffect(effect: any, deps?: any[]): void;
  export function useRef<T>(initialValue: T | null): { current: T | null };
  const React: any;
  export default React;
}

declare module "react/jsx-runtime" {
  export const Fragment: any;
  export function jsx(type: any, props: any, key?: any): any;
  export function jsxs(type: any, props: any, key?: any): any;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
