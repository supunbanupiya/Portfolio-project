import axiosClient from '../../api/axiosClient.js';

export const portfolioService = {
  async getProfile() {
    const { data } = await axiosClient.get('/portfolio/profile');
    return data;
  },
  async getProjects() {
    const { data } = await axiosClient.get('/portfolio/projects');
    return data;
  },
  async getTracks() {
    const { data } = await axiosClient.get('/portfolio/tracks');
    return data;
  }
};
