import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { userSlice } from './user/slice.js';
import { qrSlice } from './qr/slice.js';
import { authSlice } from './auth/slice.js';
import { baseApi } from './api/slice.js';

function saveToLocalStorage(state) {
  try {
    const serialisedState = JSON.stringify(state);
    localStorage.setItem('persistantState', serialisedState);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn(e);
  }
}

// load string from localStarage and convert into an Object
// invalid output must be undefined
function loadFromLocalStorage() {
  try {
    const serialisedState = localStorage.getItem('persistantState');
    if (serialisedState === null) return undefined;
    return JSON.parse(serialisedState);
  } catch (e) {
    // eslint-disable-next-line no-console
    console.warn(e);
    return undefined;
  }
}

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    auth: authSlice.reducer,
    user: userSlice.reducer,
    qr: qrSlice.reducer,
  },
  middleware: (gDM) => gDM().concat(baseApi.middleware),
  preloadedState: loadFromLocalStorage(),
});
setupListeners(store.dispatch);
store.subscribe(() => {
  const localStore = store.getState();
  saveToLocalStorage({
    ...localStore,
    qr: {
      ...localStore.qr,
      qrLoaded: false,
    },
  });
});
