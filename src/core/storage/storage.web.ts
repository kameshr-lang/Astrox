const KEY = 'access_token';

export const Storage = {
  setAccessToken: (token: string) => localStorage.setItem(KEY, token),
  getAccessToken: (): string | undefined => localStorage.getItem(KEY) ?? undefined,
  deleteAccessToken: () => localStorage.removeItem(KEY),
  clear: () => localStorage.clear(),
};
