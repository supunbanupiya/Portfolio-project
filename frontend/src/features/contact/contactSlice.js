import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { contactService } from './contactService.js';

export const submitContact = createAsyncThunk('contact/submit', async (payload, { rejectWithValue }) => {
  try {
    return await contactService.submitContact(payload);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const fetchMessages = createAsyncThunk('contact/messages', async (_, { rejectWithValue }) => {
  try {
    return await contactService.getMessages();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const fetchDashboardStats = createAsyncThunk('contact/stats', async (_, { rejectWithValue }) => {
  try {
    return await contactService.getStats();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const updateMessageStatus = createAsyncThunk('contact/updateStatus', async ({ id, status }, { rejectWithValue }) => {
  try {
    return await contactService.updateMessageStatus(id, status);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const deleteMessage = createAsyncThunk('contact/delete', async (id, { rejectWithValue }) => {
  try {
    await contactService.deleteMessage(id);
    return id;
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const sendCustomerEmail = createAsyncThunk('contact/sendEmail', async (payload, { rejectWithValue }) => {
  try {
    return await contactService.sendCustomerEmail(payload);
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const contactSlice = createSlice({
  name: 'contact',
  initialState: {
    submitting: false,
    successMessage: null,
    error: null,
    messages: [],
    stats: null,
    loadingMessages: false,
    sendingEmail: false,
    emailSuccessMessage: null
  },
  reducers: {
    clearContactState: (state) => {
      state.successMessage = null;
      state.error = null;
      state.emailSuccessMessage = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitContact.pending, (state) => {
        state.submitting = true;
        state.successMessage = null;
        state.error = null;
      })
      .addCase(submitContact.fulfilled, (state, action) => {
        state.submitting = false;
        state.successMessage = action.payload.message;
      })
      .addCase(submitContact.rejected, (state, action) => {
        state.submitting = false;
        state.error = action.payload;
      })
      .addCase(fetchMessages.pending, (state) => {
        state.loadingMessages = true;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.loadingMessages = false;
        state.messages = action.payload.messages || [];
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.loadingMessages = false;
        state.error = action.payload;
      })
      .addCase(fetchDashboardStats.fulfilled, (state, action) => {
        state.stats = action.payload.stats;
      })
      .addCase(updateMessageStatus.fulfilled, (state, action) => {
        const updated = action.payload.contact;
        state.messages = state.messages.map((message) =>
          message.id === updated.id ? updated : message
        );
      })
      .addCase(deleteMessage.fulfilled, (state, action) => {
        state.messages = state.messages.filter((message) => message.id !== action.payload);
      })
      .addCase(sendCustomerEmail.pending, (state) => {
        state.sendingEmail = true;
        state.emailSuccessMessage = null;
        state.error = null;
      })
      .addCase(sendCustomerEmail.fulfilled, (state, action) => {
        state.sendingEmail = false;
        state.emailSuccessMessage = action.payload.message;
      })
      .addCase(sendCustomerEmail.rejected, (state, action) => {
        state.sendingEmail = false;
        state.error = action.payload;
      });
  }
});

export const { clearContactState } = contactSlice.actions;
export default contactSlice.reducer;