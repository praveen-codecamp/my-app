import { configureStore } from '@reduxjs/toolkit';
import { formApi } from './formStore';
import { userApi } from './userStore';
import { notificationApi } from './notificationStore';

export const store = configureStore({
  reducer: {
    [formApi.reducerPath]: formApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [notificationApi.reducerPath]: notificationApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      formApi.middleware,
      userApi.middleware,
      notificationApi.middleware
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
