import api from './api.service';
const apiUrl = "/recipes";
const urlParam = "?type=admin"

class RecipeService {
  List() {
    return api.get(`${apiUrl}${urlParam}`).then((resp) => resp.data);
  }
  Add(data) {
    return api.post(apiUrl, data).then((resp) => resp.data);
  }
  Get(id) {
    return api.get(`${apiUrl}/${id}${urlParam}`).then((resp) => resp.data);
  }
  Update(id, data) {
    return api.put(`${apiUrl}/${id}`, data).then((resp) => resp.data)
  }
  Remove(id) {
    return api.delete(`${apiUrl}/${id}`)
  }
  IngredientsList(id) {
    return api.get(`${apiUrl}/${id}/ingredients`).then((resp) => resp.data);
  }
  UpdateIngredients(id, data) {
    return api.put(`${apiUrl}/${id}/ingredients`, data).then((resp) => resp.data)
  }
  AdditionList(id) {
    return api.get(`${apiUrl}/${id}/additions`).then((resp) => resp.data);
  }
  UpdateAdditions(id, data) {
    return api.put(`${apiUrl}/${id}/additions`, data).then((resp) => resp.data)
  }
  CategoriesList(id) {
    return api.get(`${apiUrl}/${id}/categories`).then((resp) => resp.data);
  }
  UpdateCategories(id, data) {
    return api.put(`${apiUrl}/${id}/categories`, data).then((resp) => resp.data)
  }
  InstructionsList(id) {
    return api.get(`${apiUrl}/${id}/instructions`).then((resp) => resp.data);
  }
  UpdateInstructions(id, data) {
    return api.put(`${apiUrl}/${id}/instructions`, data).then((resp) => resp.data)
  }
}

export default new RecipeService();