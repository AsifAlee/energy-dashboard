import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchLivePowerData } from '../services/mockApi';

export interface PowerDataPoint {
    timestamp: number;
    active: number;
    reactive: number;
}

interface PowerState {
    currentPower: {
        active: number;
        reactive: number;
    };
    chartData: PowerDataPoint[];
    isPolling: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: PowerState = {
    currentPower: { active: 0, reactive: 0 },
    chartData: [],
    isPolling: false,
    loading: false,
    error: null,
};

export const fetchLivePower = createAsyncThunk(
    'power/fetchLivePower',
    async (_, { rejectWithValue }) => {
        try {
            const data = await fetchLivePowerData();
            return data;
        } catch (err) {
            return rejectWithValue('Failed to fetch power data');
        }
    }
);

const powerSlice = createSlice({
    name: 'power',
    initialState,
    reducers: {
        startPolling(state) {
            state.isPolling = true;
        },
        stopPolling(state) {
            state.isPolling = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLivePower.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLivePower.fulfilled, (state, action) => {
                state.loading = false;
                const newPoints = action.payload;

                if (newPoints.length > 0) {
                    const latest = newPoints[newPoints.length - 1];
                    state.currentPower = { active: latest.active, reactive: latest.reactive };
                }

                state.chartData = [...state.chartData, ...newPoints];

                if (state.chartData.length > 100) {
                    const excess = state.chartData.length - 100;
                    state.chartData = state.chartData.slice(excess);
                }
            })
            .addCase(fetchLivePower.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { startPolling, stopPolling } = powerSlice.actions;

export default powerSlice.reducer;
