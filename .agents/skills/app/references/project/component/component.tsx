import type { Example } from "../types/example";
import { ComponentVariant } from "./component.variant";

type ComponentProps = {
    title: string;
    content: Example;
};

export const Component = ({ title, content }: ComponentProps) => {
    return (
        <div>
            <h2>{title}</h2>
            <p>{content.name} </p>
            <p>{content.description}</p>
            {/* According main component necessity <ComponentVariant /> can be used or removed */}
            <ComponentVariant description="I'm a example component variant" />
        </div>
    );
};
