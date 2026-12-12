type ComponentVariantProps = {
    description: string;
};

/*
ComponentVariant is a variant of the main component that can be used to demonstrate different styles or behaviors. 
It accepts props and renders content accordingly. 
Depending on the main component's requirements, this variant can be included or omitted in the final implementation.
*/
export const ComponentVariant = ({ description }: ComponentVariantProps) => {
    return <p>{description}</p>;
};
