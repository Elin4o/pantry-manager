import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { HttpError } from "@/api/errors";
import type { components } from "@/api/schema";

type Schemas = components["schemas"];
type ListDetail = Schemas["ShoppingListDetailDto"];

const keys = {
  lists: (householdId: string) => ["shopping", householdId, "lists"] as const,
  list: (householdId: string, listId: string) =>
    ["shopping", householdId, "list", listId] as const,
};

export function useShoppingLists(householdId: string) {
  return useQuery({
    queryKey: keys.lists(householdId),
    queryFn: async () => {
      const { data, response } = await api.GET(
        "/households/{householdId}/shopping-lists",
        {
          params: { path: { householdId } },
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
  });
}

export function useShoppingList(householdId: string, listId: string) {
  return useQuery({
    queryKey: keys.list(householdId, listId),
    queryFn: async () => {
      const { data, response } = await api.GET(
        "/households/{householdId}/shopping-lists/{listId}",
        {
          params: { path: { householdId, listId } },
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
  });
}

export function useCreateList(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      const { data, response } = await api.POST(
        "/households/{householdId}/shopping-lists",
        {
          params: { path: { householdId } },
          body: { name },
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: keys.lists(householdId) }),
  });
}

export function useDeleteList(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (listId: string) => {
      const { response } = await api.DELETE(
        "/households/{householdId}/shopping-lists/{listId}",
        {
          params: { path: { householdId, listId } },
        },
      );
      if (!response.ok) throw new HttpError(response.status);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: keys.lists(householdId) }),
  });
}

export function useAddListItem(householdId: string, listId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: Schemas["CreateListItemDto"]) => {
      const { data, response } = await api.POST(
        "/households/{householdId}/shopping-lists/{listId}/items",
        {
          params: { path: { householdId, listId } },
          body,
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: keys.list(householdId, listId),
      }),
  });
}

export function useUpdateListItem(householdId: string, listId: string) {
  const queryClient = useQueryClient();
  const queryKey = keys.list(householdId, listId);
  return useMutation({
    mutationFn: async ({
      itemId,
      changes,
    }: {
      itemId: string;
      changes: Schemas["UpdateListItemDto"];
    }) => {
      const { data, response } = await api.PATCH(
        "/households/{householdId}/shopping-lists/{listId}/items/{itemId}",
        { params: { path: { householdId, listId, itemId } }, body: changes },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onMutate: async ({ itemId, changes }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<ListDetail>(queryKey);
      if (previous) {
        queryClient.setQueryData<ListDetail>(queryKey, {
          ...previous,
          items: previous.items.map((item) =>
            item.id === itemId ? { ...item, ...changes } : item,
          ),
        });
      }
      return { previous };
    },
    onError: (_error, _variables, context) => {
      if (context?.previous)
        queryClient.setQueryData(queryKey, context.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  });
}

export function useDeleteListItem(householdId: string, listId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (itemId: string) => {
      const { response } = await api.DELETE(
        "/households/{householdId}/shopping-lists/{listId}/items/{itemId}",
        { params: { path: { householdId, listId, itemId } } },
      );
      if (!response.ok) throw new HttpError(response.status);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: keys.list(householdId, listId),
      }),
  });
}

export function useTransferBought(householdId: string, listId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const { data, response } = await api.POST(
        "/households/{householdId}/shopping-lists/{listId}/transfer",
        {
          params: { path: { householdId, listId } },
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({
          queryKey: keys.list(householdId, listId),
        }),
        queryClient.invalidateQueries({ queryKey: ["pantry", householdId] }),
      ]),
  });
}
