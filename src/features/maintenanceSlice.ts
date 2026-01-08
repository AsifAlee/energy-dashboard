import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { submitTicketApi } from '../services/mockApi';

export interface Ticket {
    id: string;
    siteId: string;
    subject: string;
    description: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'Open' | 'In Progress' | 'Closed';
    createdAt: number;
}

interface MaintenanceState {
    tickets: Ticket[];
    submitting: boolean;
    lastSubmitted: Ticket | null;
    error: string | null;
}

const initialState: MaintenanceState = {
    tickets: [],
    submitting: false,
    lastSubmitted: null,
    error: null,
};

export const submitTicketAsync = createAsyncThunk(
    'maintenance/submitTicket',
    async (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'status'>, { rejectWithValue }) => {
        try {
            const data = await submitTicketApi(ticketData);
            return data;
        } catch (err) {
            return rejectWithValue('Failed to submit ticket');
        }
    }
);

const maintenanceSlice = createSlice({
    name: 'maintenance',
    initialState,
    reducers: {
        clearLastSubmitted(state) {
            state.lastSubmitted = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(submitTicketAsync.pending, (state) => {
                state.submitting = true;
                state.error = null;
            })
            .addCase(submitTicketAsync.fulfilled, (state, action) => {
                state.submitting = false;
                state.lastSubmitted = action.payload;
                state.tickets.push(action.payload);
            })
            .addCase(submitTicketAsync.rejected, (state, action) => {
                state.submitting = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearLastSubmitted } = maintenanceSlice.actions;

export default maintenanceSlice.reducer;
