import axiosClient from '../../api/axiosClient.js';

export const contactService = {
  async submitContact(payload) {
    const { data } = await axiosClient.post('/contact', payload);
    return data;
  },

  async getMessages() {
    const { data } = await axiosClient.get('/admin/messages');
    return data;
  },

  async getStats() {
    const { data } = await axiosClient.get('/admin/stats');
    return data;
  },

  async updateMessageStatus(id, status) {
    const { data } = await axiosClient.patch(`/admin/messages/${id}/status`, { status });
    return data;
  },

  async deleteMessage(id) {
    const { data } = await axiosClient.delete(`/admin/messages/${id}`);
    return data;
  },

  async sendCustomerEmail(payload) {
    const { data } = await axiosClient.post('/admin/send-email', payload);
    return data;
  }
};