import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { components } from "@/api/schema";

export interface PantryFilters {
  search?: string;
  expiringInDays?: number;
}

export function usePantryItems(
  householdId: string | undefined,
  filters: PantryFilters,
) {
  return useQuery({
    queryKey: ["pantry", householdId, filters],
    enabled: Boolean(householdId),
    queryFn: async () => {
      const { data, response } = await api.GET(
        "/households/{householdId}/pantry-items",
        {
          params: {
            path: { householdId: householdId ?? "" },
            query: { ...filters, limit: 100 },
          },
        },
      );
      if (!data) throw new Error(`Failed to load pantry (${response.status})`);
      return data;
    },
  });
}

export function useCreatePantryItem(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: components["schemas"]["CreatePantryItemDto"]) => {
      const { data, response } = await api.POST(
        "/households/{householdId}/pantry-items",
        {
          params: { path: { householdId } },
          body,
        },
      );
      if (!data) throw new Error(`Failed to create item (${response.status})`);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["pantry", householdId] }),
  });
}
