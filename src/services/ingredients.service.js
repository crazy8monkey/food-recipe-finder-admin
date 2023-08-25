import api from './api.service';
const apiUrl = "/admin/recipes";

class IngredientsService {
  List(id) {
    return api.get(`${apiUrl}/${id}/ingredients`).then((resp) => resp.data).then((resp) => resp.data);
  }
//   Add(data) {
//     return api.post(apiUrl, data).then((resp) => resp.data).then((resp) => resp.data);
//   }
//   Get(id) {
//     return api.get(`${apiUrl}/${id}`).then((resp) => resp.data).then((resp) => resp.data);
//   }
  Update(id, data) {
    return api.put(`${apiUrl}/${id}/ingredients`, data).then((resp) => resp.data)
  }

}

export default new IngredientsService();