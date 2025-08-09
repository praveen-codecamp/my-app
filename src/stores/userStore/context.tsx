import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import { userReducer, initialUserState, USER_STATE_VERSION } from "./reducer";
import { UserAction, UserActionType, UserState } from "./types";
import { loadState, saveState, clearState } from "../persistence";

const STORAGE_KEY = "userStore.v" + USER_STATE_VERSION;

const UserStateContext = createContext<UserState | undefined>(undefined);
const UserDispatchContext = createContext<
  React.Dispatch<UserAction> | undefined
>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, dispatch] = useReducer(userReducer, initialUserState);

  useEffect(() => {
    const persisted = loadState<UserState>(STORAGE_KEY);
    if (persisted && persisted.__version === USER_STATE_VERSION) {
      dispatch({ type: UserActionType.HYDRATE, payload: persisted });
    } else if (persisted) {
      clearState(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    saveState(STORAGE_KEY, state);
  }, [state]);

  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
    }
  }, [state]);

  const stateValue = useMemo(() => state, [state]);
  const dispatchValue = useMemo(() => dispatch, [dispatch]);

  return (
    <UserStateContext.Provider value={stateValue}>
      <UserDispatchContext.Provider value={dispatchValue}>
        {children}
      </UserDispatchContext.Provider>
    </UserStateContext.Provider>
  );
};

export const useUserState = () => {
  const context = useContext(UserStateContext);
  if (!context)
    throw new Error("useUserState must be used within a UserProvider");
  return context;
};

export const useUserDispatch = () => {
  const context = useContext(UserDispatchContext);
  if (!context)
    throw new Error("useUserDispatch must be used within a UserProvider");
  return context;
};
