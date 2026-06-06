import { MMKV } from 'react-native-mmkv';

const mmkv = new MMKV();

export const Storage = {
  setAccessToken: (token: string) => mmkv.set('access_token', token),
  getAccessToken: (): string | undefined => mmkv.getString('access_token'),
  deleteAccessToken: () => mmkv.delete('access_token'),
  clear: () => mmkv.clearAll(),
};
