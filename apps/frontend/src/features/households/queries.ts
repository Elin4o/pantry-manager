import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { HttpError } from "@/api/errors";

export function useHouseholds() {
  return useQuery({
    queryKey: ["households"],
    queryFn: async () => {
      const { data, response } = await api.GET("/households");
      if (!data)
        throw new Error(`Failed to load households (${response.status})`);
      return data;
    },
  });
}

export function useRenameHousehold(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      const { data, response } = await api.PATCH("/households/{householdId}", {
        params: { path: { householdId } },
        body: { name },
      });
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["households"] }),
  });
}

export function useCreateHousehold() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      const { data, response } = await api.POST("/households", {
        body: { name },
      });
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["households"] }),
  });
}
