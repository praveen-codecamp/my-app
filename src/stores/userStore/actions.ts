import { UserActionType, User, UserState } from "./types";

export const setUsers = (users: User[]) => ({
  type: UserActionType.SET_USERS as const,
  payload: users,
});

export const selectUser = (user: User | null) => ({
  type: UserActionType.SELECT_USER as const,
  payload: user,
});

export const hydrateUserState = (state: UserState) => ({
  type: UserActionType.HYDRATE as const,
  payload: state,
});

export const resetUserState = () => ({
  type: UserActionType.RESET as const,
});
