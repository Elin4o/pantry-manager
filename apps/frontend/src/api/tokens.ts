let accessToken: string | null = null;

export const tokens = {
  getAccess: () => accessToken,
  set: (token: string) => {
    accessToken = token;
  },
  clear: () => {
    accessToken = null;
  },
};
