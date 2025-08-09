import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userStore";
import formReducer from "./formStore";
import notificationReducer from "./notificationStore";

export const store = configureStore({
  reducer: {
    users: userReducer,
    form: formReducer,
    notification: notificationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
