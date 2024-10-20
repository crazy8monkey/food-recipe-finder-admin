import api from './api.service';
const apiUrl = "/recipes";

export const recipeList = () => {
  return api.get(`${apiUrl}`).then((resp) => resp.data);
}

export const addNewRecipe = (data) => {
  return api.post(apiUrl, data).then((resp) => resp.data);
}

export const retrieveRecipe = (id) => {
  return api.get(`${apiUrl}/${id}`).then((resp) => resp.data);
}

export const grabAssociatedRecipes = (id) => {
  return api.get(`${apiUrl}/${id}/associated`).then((resp) => resp.data);
}

export const saveAssociatedRecipes = (id, data) => {
  return api.post(`${apiUrl}/${id}/associated`, data).then((resp) => resp.data)
}

class RecipeService {
  Get(id) {
    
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
    return api.post(`${apiUrl}/${id}/ingredients`, data).then((resp) => resp.data)
  }
  CategoriesList(id) {
    return api.get(`${apiUrl}/${id}/categories`).then((resp) => resp.data);
  }
  UpdateCategories(id, data) {
    return api.post(`${apiUrl}/${id}/categories`, data).then((resp) => resp.data)
  }
  InstructionsList(id) {
    return api.get(`${apiUrl}/${id}/instructions`).then((resp) => resp.data);
  }
  UpdateInstructions(id, data) {
    return api.post(`${apiUrl}/${id}/instructions`, data).then((resp) => resp.data)
  }
  Description(id) {
    return api.get(`${apiUrl}/${id}/description`).then((resp) => resp.data);
  }
  UpdateDescription(id, data) {
    return api.put(`${apiUrl}/${id}/description`, data).then((resp) => resp.data)
  }

}

export default new RecipeService();