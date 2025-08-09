export interface User {
  id: string;
  name: string;
  role: string;
}

export interface UserState {
  users: User[];
  selectedUser: User | null;
  __version: number;
}

export enum UserActionType {
  SET_USERS = "SET_USERS",
  SELECT_USER = "SELECT_USER",
  HYDRATE = "HYDRATE",
  RESET = "RESET",
}

export type UserAction =
  | { type: UserActionType.SET_USERS; payload: User[] }
  | { type: UserActionType.SELECT_USER; payload: User | null }
  | { type: UserActionType.HYDRATE; payload: UserState }
  | { type: UserActionType.RESET };
