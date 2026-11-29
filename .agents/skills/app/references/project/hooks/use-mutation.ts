import { useMutation } from "@tanstack/react-query";
import type { ExampleRequestDTO, ExampleResponseDTO } from "../dto/example.dto";

import { exampleService } from "../services/example";

export const useMutationHook = () => {
    return useMutation({
        mutationFn: async (data: ExampleRequestDTO) =>
            exampleService.create(data),
        onSuccess: (data: ExampleResponseDTO) => {
            //content about success handling can be added here, like showing a toast notification or updating the UI with the new data.
        },
        onError: (data: ExampleResponseDTO) => {
            //Content about error handling can be added here, like showing a toast notification or logging the error to an external service.
        },
        //You can expands according hook necessity, like onSettled, onMutate, etc.
    });
};
