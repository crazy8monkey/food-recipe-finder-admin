import api from './api.service';
const apiUrl = "/categories";

class CategoriesService {
  List() {
    return api.get(apiUrl).then((resp) => resp.data);
  }
  Add(data) {
    return api.post(apiUrl, data)
      .then((resp) => resp.data);
  }
  Update(id, data) {
    return api.put(`${apiUrl}/${id}`, data)
      .then((resp) => resp.data);
  }
  Remove(id) {
    return api.delete(`${apiUrl}/${id}`)
  }
  Get(id) {
    return api.get(`${apiUrl}/${id}`).then((resp) => resp.data);
  }
  getIngredients(id) {
    return api.get(`${apiUrl}/${id}/ingredients`).then((resp) => resp.data);
  }
  getTasteList(id) {
    return api.get(`${apiUrl}/${id}/tastes`).then((resp) => resp.data);
  }
  addTaste(id, data) {
    return api.post(`${apiUrl}/${id}/tastes`, data)
      .then((resp) => resp.data);
  }
  addTasteIngredients(id, taste_id, data) {
    return api.post(`${apiUrl}/${id}/tastes/${taste_id}`, data)
      .then((resp) => resp.data);
  }
  removeTaste(id, taste_id) {
    return api.delete(`${apiUrl}/${id}/tastes/${taste_id}`)
      .then((resp) => resp.data);
  }

}

export default new CategoriesService();