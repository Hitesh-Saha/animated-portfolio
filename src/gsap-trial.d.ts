declare module "gsap-trial/SplitText" {
  export interface SplitTextConfig {
    type?: string;
    linesClass?: string;
    wordsClass?: string;
    charsClass?: string;
    absolute?: boolean;
    [key: string]: any;
  }

  export class SplitText {
    constructor(targets: string | Element | Element[] | NodeList | any, vars?: SplitTextConfig);
    public chars: any[];
    public words: any[];
    public lines: any[];
    public revert(): void;
  }
}

declare module "gsap-trial/ScrollSmoother" {
  import { Plugin } from "gsap";
  const ScrollSmoother: Plugin;
  export { ScrollSmoother };
  export default ScrollSmoother;
}
