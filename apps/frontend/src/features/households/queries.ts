import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/api/client";
import { HttpError } from "@/api/errors";
import type { QueryClient } from "@tanstack/react-query";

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

function forgetHousehold(queryClient: QueryClient, householdId: string) {
  for (const key of ["pantry", "shopping", "members", "invitations"]) {
    queryClient.removeQueries({ queryKey: [key, householdId] });
  }
  return queryClient.invalidateQueries({ queryKey: ["households"] });
}

export function useMembers(householdId: string) {
  return useQuery({
    queryKey: ["members", householdId],
    queryFn: async () => {
      const { data, response } = await api.GET(
        "/households/{householdId}/members",
        {
          params: { path: { householdId } },
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
  });
}

export function useRemoveMember(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (memberId: string) => {
      const { response } = await api.DELETE(
        "/households/{householdId}/members/{memberId}",
        {
          params: { path: { householdId, memberId } },
        },
      );
      if (!response.ok) throw new HttpError(response.status);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["members", householdId] }),
  });
}

export function useLeaveHousehold(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const { response } = await api.POST("/households/{householdId}/leave", {
        params: { path: { householdId } },
      });
      if (!response.ok) throw new HttpError(response.status);
    },
    onSuccess: () => forgetHousehold(queryClient, householdId),
  });
}

export function useDeleteHousehold(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (confirmName: string) => {
      const { response } = await api.DELETE("/households/{householdId}", {
        params: { path: { householdId }, query: { confirmName } },
      });
      if (!response.ok) throw new HttpError(response.status);
    },
    onSuccess: () => forgetHousehold(queryClient, householdId),
  });
}

export function useInvitations(householdId: string) {
  return useQuery({
    queryKey: ["invitations", householdId],
    queryFn: async () => {
      const { data, response } = await api.GET(
        "/households/{householdId}/invitations",
        {
          params: { path: { householdId } },
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
  });
}

export function useCreateInvitation(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (maxUses: number) => {
      const { data, response } = await api.POST(
        "/households/{householdId}/invitations",
        {
          params: { path: { householdId } },
          body: { maxUses },
        },
      );
      if (!data) throw new HttpError(response.status);
      return data;
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["invitations", householdId] }),
  });
}

export function useRevokeInvitation(householdId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (invitationId: string) => {
      const { response } = await api.DELETE(
        "/households/{householdId}/invitations/{invitationId}",
        {
          params: { path: { householdId, invitationId } },
        },
      );
      if (!response.ok) throw new HttpError(response.status);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["invitations", householdId] }),
  });
}
