import { UserState, UserAction, UserActionType } from "./types";

export const USER_STATE_VERSION = 1;

export const initialUserState: UserState = {
  users: [],
  selectedUser: null,
  __version: USER_STATE_VERSION,
};

export const userReducer = (
  state: UserState = initialUserState,
  action: UserAction
): UserState => {
  switch (action.type) {
    case UserActionType.SET_USERS:
      return { ...state, users: action.payload };
    case UserActionType.SELECT_USER:
      return { ...state, selectedUser: action.payload };
    case UserActionType.HYDRATE:
      return { ...state, ...action.payload };
    case UserActionType.RESET:
      return { ...initialUserState };
    default:
      throw new Error(`Unhandled action type: ${String((action as any).type)}`);
  }
};
