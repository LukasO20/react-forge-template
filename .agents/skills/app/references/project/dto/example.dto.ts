export type ExampleRequestDTO = {
    id: string;
    email: string;
};

//Response DTOs can be changed according to the API response so don't consider this structure as final
export type ExampleResponseDTO = {
    name: string;
    email: string;
    status: "active" | "inactive";
};
