import { apiRequest } from "../../../../../../app/services/api-client";
import type { ExampleResponseDTO, ExampleRequestDTO } from "../dto/example.dto";

export const exampleService = {
    list: () => apiRequest<ExampleResponseDTO[]>("/api-url"),

    getById: ({ id }: ExampleRequestDTO) =>
        apiRequest<ExampleResponseDTO>(`/api-url/${encodeURIComponent(id)}`),

    create: (data: ExampleRequestDTO) =>
        apiRequest<ExampleResponseDTO>("/api-url", {
            method: "POST",
            body: JSON.stringify(data),
        }),

    remove: (id: string) =>
        apiRequest<void>(`/api-url/${encodeURIComponent(id)}`, {
            method: "DELETE",
        }),

    //You can add more service methods here, like update, etc.
};
