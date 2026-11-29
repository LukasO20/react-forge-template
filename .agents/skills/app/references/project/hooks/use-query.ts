import { useQuery } from "@tanstack/react-query";
import { exampleService } from "../services/example";

export const useQueryHook = () => {
    return useQuery({
        queryKey: ["example"],
        queryFn: () => exampleService.list(),
        //You can expands according hook necessity, like onSuccess, onError, etc.
    });
};
