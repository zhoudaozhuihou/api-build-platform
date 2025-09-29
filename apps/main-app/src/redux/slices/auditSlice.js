import { createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';

// 审计日志结构：
// { id, entityId, entityType, action, operator, timestamp, fromStatus, toStatus, reason }

const auditAdapter = createEntityAdapter({
  selectId: log => log.id,
  sortComparer: (a, b) => b.timestamp.localeCompare(a.timestamp)
});

const initialState = auditAdapter.getInitialState({
  status: 'idle',
  error: null,
});

export const fetchAuditLogs = createAsyncThunk(
  'audit/fetchAuditLogs',
  async () => {
    try {
      const logs = JSON.parse(localStorage.getItem('auditLogs')) || [];
      return logs;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);

export const addAuditLog = createAsyncThunk(
  'audit/addAuditLog',
  async (log) => {
    try {
      const enriched = {
        id: Date.now().toString(),
        operator: log.operator || 'system',
        timestamp: new Date().toISOString(),
        ...log,
      };
      const existing = JSON.parse(localStorage.getItem('auditLogs')) || [];
      const updated = [enriched, ...existing];
      localStorage.setItem('auditLogs', JSON.stringify(updated));
      return enriched;
    } catch (error) {
      return Promise.reject(error.message);
    }
  }
);

const auditSlice = createSlice({
  name: 'audit',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAuditLogs.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchAuditLogs.fulfilled, (state, action) => {
        state.status = 'succeeded';
        auditAdapter.setAll(state, action.payload);
      })
      .addCase(fetchAuditLogs.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(addAuditLog.fulfilled, (state, action) => {
        auditAdapter.addOne(state, action.payload);
      });
  }
});

export const {
  selectAll: selectAllAuditLogs,
  selectById: selectAuditLogById,
  selectIds: selectAuditLogIds
} = auditAdapter.getSelectors(state => state.audit);

// 选择指定实体的审计日志
export const selectAuditLogsByEntityId = (state, entityId) => {
  const all = selectAllAuditLogs(state);
  return all.filter(log => log.entityId === entityId);
};

export default auditSlice.reducer;