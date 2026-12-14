import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";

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
