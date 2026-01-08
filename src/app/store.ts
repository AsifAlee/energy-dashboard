import { configureStore } from '@reduxjs/toolkit';
import powerReducer from '../features/powerSlice';
import alarmReducer from '../features/alarmSlice';
import siteReducer from '../features/siteSlice';
import maintenanceReducer from '../features/maintenanceSlice';

export const store = configureStore({
    reducer: {
        power: powerReducer,
        alarms: alarmReducer,
        site: siteReducer,
        maintenance: maintenanceReducer,
    },
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
