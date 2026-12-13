import type {
    DetailedHTMLProps,
    HTMLAttributes
} from "react";

declare module "react" {
    namespace JSX {
        interface IntrinsicElements {
            "jc-main": DetailedHTMLProps<
                HTMLAttributes<HTMLElement>,
                HTMLElement
            >;
        }
    }
}