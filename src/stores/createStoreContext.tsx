import React, { createContext, useContext, useMemo, useReducer } from "react";

export function createStoreContext<S, A>(
  reducer: (state: S, action: A) => S,
  initialState: S,
  displayName: string
) {
  const StateContext = createContext<S | undefined>(undefined);
  const DispatchContext = createContext<React.Dispatch<A> | undefined>(
    undefined
  );

  function Provider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, initialState);
    const stateValue = useMemo(() => state, [state]);
    const dispatchValue = useMemo(() => dispatch, [dispatch]);

    return (
      <StateContext.Provider value={stateValue}>
        <DispatchContext.Provider value={dispatchValue}>
          {children}
        </DispatchContext.Provider>
      </StateContext.Provider>
    );
  }

  Provider.displayName = `${displayName}Provider`;

  function useStateCtx() {
    const ctx = useContext(StateContext);
    if (!ctx)
      throw new Error(`${displayName}: useState must be used within Provider`);
    return ctx;
  }

  function useDispatchCtx() {
    const ctx = useContext(DispatchContext);
    if (!ctx)
      throw new Error(
        `${displayName}: useDispatch must be used within Provider`
      );
    return ctx;
  }

  return { Provider, useStateCtx, useDispatchCtx };
}
