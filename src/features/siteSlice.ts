import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchSiteDetails } from '../services/mockApi';

export interface SiteInfo {
    id: string;
    name: string;
    location: string;
    operatingMode: 'Grid Following' | 'Microgrid' | 'Standalone';
}

export interface EnergyStat {
    date: string; // YYYY-MM-DD
    solar: number; // kWh
    grid: number; // kWh
}

interface SiteState {
    siteInfo: SiteInfo | null;
    energyStats: EnergyStat[];
    loading: boolean;
    error: string | null;
}

const initialState: SiteState = {
    siteInfo: null,
    energyStats: [],
    loading: false,
    error: null,
};

export const fetchSiteAsync = createAsyncThunk(
    'site/fetchSite',
    async (id: string, { rejectWithValue }) => {
        try {
            const data = await fetchSiteDetails(id);
            return data;
        } catch (err) {
            return rejectWithValue('Failed to fetch site details');
        }
    }
);

const siteSlice = createSlice({
    name: 'site',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSiteAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSiteAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.siteInfo = action.payload.info;
                state.energyStats = action.payload.stats;
            })
            .addCase(fetchSiteAsync.rejected, (state, action) => {
                state.loading = false;
                state.siteInfo = null;
                state.energyStats = [];
                state.error = action.payload as string;
            });
    },
});

export default siteSlice.reducer;
