import api from './api.service';
const apiUrl = "/admin/recipes";

class AdditionsService {
  List(id) {
    return api.get(`${apiUrl}/${id}/additions`).then((resp) => resp.data).then((resp) => resp.data);
  }
  Update(id, data) {
    return api.put(`${apiUrl}/${id}/additions`, data).then((resp) => resp.data)
  }

}

export default new AdditionsService();