import { createSlice, type PayloadAction, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchAlarms } from '../services/mockApi';

export interface Alarm {
    id: string;
    code: string;
    description: string;
    siteName: string;
    severity: 'Critical' | 'Major' | 'Minor' | 'Info';
    timestamp: number;
    tags: string[];
}

interface AlarmState {
    alarms: Alarm[];
    filteredAlarms: Alarm[]; // Displayed list (after view mode filter)
    favorites: string[]; // Array of IDs
    loading: boolean;
    error: string | null;
    searchTerm: string; // Current applied search term
    viewMode: 'all' | 'favorites';
}

const initialState: AlarmState = {
    alarms: [],
    filteredAlarms: [],
    favorites: [],
    loading: false,
    error: null,
    searchTerm: '',
    viewMode: 'all',
};

export const fetchAlarmsAsync = createAsyncThunk(
    'alarms/fetchAlarms',
    async (searchTerm: string | undefined, { rejectWithValue }) => {
        try {
            const data = await fetchAlarms(searchTerm);
            return data;
        } catch (err) {
            return rejectWithValue('Failed to fetch alarms');
        }
    }
);

// Helper to filter alarms based on View Mode ONLY (since search is server-side)
const applyViewFilter = (state: AlarmState) => {
    if (state.viewMode === 'favorites') {
        state.filteredAlarms = state.alarms.filter(a => state.favorites.includes(a.id));
    } else {
        state.filteredAlarms = state.alarms;
    }
};

const alarmSlice = createSlice({
    name: 'alarms',
    initialState,
    reducers: {
        setSearchTerm(state, action: PayloadAction<string>) {
            state.searchTerm = action.payload;
        },
        setViewMode(state, action: PayloadAction<'all' | 'favorites'>) {
            state.viewMode = action.payload;
            applyViewFilter(state);
        },
        toggleFavorite(state, action: PayloadAction<string>) {
            const id = action.payload;
            if (state.favorites.includes(id)) {
                state.favorites = state.favorites.filter((fav) => fav !== id);
            } else {
                state.favorites.push(id);
            }
            applyViewFilter(state);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchAlarmsAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAlarmsAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.alarms = action.payload;
                applyViewFilter(state);
            })
            .addCase(fetchAlarmsAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { setSearchTerm, setViewMode, toggleFavorite } = alarmSlice.actions;

export default alarmSlice.reducer;
