import { useMemo } from 'react';
import { useUserState } from './context';

export const useUserList = () => useUserState().users;
export const useSelectedUser = () => useUserState().selectedUser;

export const useUserCount = () => {
  const users = useUserList();
  return useMemo(() => users.length, [users]);
};

export const useUserNames = () => {
  const users = useUserList();
  return useMemo(() => users.map(u => u.name), [users]);
};
