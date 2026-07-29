import api from './api';
import { MOCK_MEDICINES, MOCK_CATEGORIES } from './mockData';

export const medicineService = {
  async searchMedicines(params = {}) {
    try {
      return await api.get('/medicines', { params });
    } catch (e) {
      // Fallback
      let items = MOCK_MEDICINES;
      if (params.q) {
        const q = params.q.toLowerCase();
        items = items.filter(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.generic_name.toLowerCase().includes(q) ||
            m.composition.toLowerCase().includes(q) ||
            m.uses.toLowerCase().includes(q)
        );
      }
      if (params.category) {
        items = items.filter((m) => m.category_slug === params.category);
      }
      return {
        success: true,
        data: { items, total: items.length, page: 1, limit: 20 },
      };
    }
  },

  async getMedicineDetail(id) {
    try {
      return await api.get(`/medicines/${id}`);
    } catch (e) {
      const found = MOCK_MEDICINES.find((m) => m.id === id) || MOCK_MEDICINES[0];
      const alternatives = MOCK_MEDICINES.filter(
        (m) =>
          m.id !== found.id &&
          (m.generic_name.toLowerCase() === found.generic_name.toLowerCase() ||
            found.composition.toLowerCase().slice(0, 10) === m.composition.toLowerCase().slice(0, 10))
      );
      return {
        success: true,
        data: {
          medicine: found,
          generic_alternatives: alternatives,
          cost_savings_estimate: '40% - 70% savings with generic bio-equivalents',
        },
      };
    }
  },

  async getCategories() {
    try {
      return await api.get('/medicines/categories');
    } catch (e) {
      return { success: true, data: MOCK_CATEGORIES };
    }
  },
};
