import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import type { components } from "@/api/schema";
import { HttpError } from "@/api/errors";

export interface PantryFilters {
  search?: string;
  expiringInDays?: number;
  status?: "active" | "consumed" | "discarded";
}

type ItemStatus = components["schemas"]["ChangeStatusDto"]["status"];

export function useChangeItemStatus(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ItemStatus }) => {
      const { data, response } = await api.PATCH(
        "/households/{householdId}/pantry-items/{id}/status",
        {
          params: { path: { householdId, id } },
          body: { status },
        },
      );
      if (!data)
        throw new Error(`Failed to change status (${response.status})`);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["pantry", householdId] }),
  });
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

export function usePantryItem(householdId: string, id: string) {
  return useQuery({
    queryKey: ["pantry", householdId, "item", id],
    queryFn: async () => {
      const { data, response } = await api.GET(
        "/households/{householdId}/pantry-items/{id}",
        {
          params: { path: { householdId, id } },
        },
      );
      if (!data) throw new HttpError(response.status);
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

export function useUpdatePantryItem(householdId: string, id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: components["schemas"]["UpdatePantryItemDto"]) => {
      const { data, response } = await api.PATCH(
        "/households/{householdId}/pantry-items/{id}",
        {
          params: { path: { householdId, id } },
          body,
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["pantry", householdId] }),
  });
}

export function useDeletePantryItem(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { response } = await api.DELETE(
        "/households/{householdId}/pantry-items/{id}",
        {
          params: { path: { householdId, id } },
        },
      );
      if (!response.ok) throw new HttpError(response.status);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["pantry", householdId],
        predicate: (query) => query.queryKey[2] !== "item",
      }),
  });
}
