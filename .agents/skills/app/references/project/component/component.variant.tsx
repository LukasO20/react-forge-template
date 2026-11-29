type ComponentVariantProps = {
    title: string;
};

//Component variant will exists depending on the necessity of the main component.
export const ComponentVariant = ({ title }: ComponentVariantProps) => {
    return "Content of the component variant";
};
