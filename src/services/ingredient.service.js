import api from './api.service';
const apiUrl = "/nutrition";


class IngredientService {
  List() {
    return api.get(`${apiUrl}`).then((resp) => resp.data);
  }
  Add(data) {
    return api.post(apiUrl, data).then((resp) => resp.data);
  }
  Get(id) {
    return api.get(`${apiUrl}/${id}`).then((resp) => resp.data);
  }
  Update(id, data) {
    return api.put(`${apiUrl}/${id}`, data).then((resp) => resp.data)
  }
  Remove(id) {
    return api.delete(`${apiUrl}/${id}`)
  }
  Products(id) {
    return api.get(`${apiUrl}/${id}/products`)
  }
  SaveProducts(id, data) {
    return api.post(`${apiUrl}/${id}/products`, data).then((resp) => resp.data);
  }
}

export default new IngredientService();