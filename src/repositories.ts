import AccountClient from "./api/account-client";
import AlgoliaClient from "./api/algolia-client";
import BlogClient from "./api/blog-client";
import BrandClient from "./api/brand-client";
import CategoryClient from "./api/category-client";
import ContactClient from "./api/contact-client";
import ImportClient from "./api/import-client";
import IngredientClient from "./api/ingredient-client";
import LoginClient from "./api/login-client";
import RecipeClient from "./api/recipe-client";
import RecipeRequestClient from "./api/requests-client";
import SearchResultClient from "./api/search-result-client";

// One shared instance each: they hold no state, and the token is read per request.
export const accountRepository = new AccountClient();
export const algoliaRepository = new AlgoliaClient();
export const blogRepository = new BlogClient();
export const brandRepository = new BrandClient();
export const categoryRepository = new CategoryClient();
export const contactRepository = new ContactClient();
export const importRepository = new ImportClient();
export const ingredientRepository = new IngredientClient();
export const loginRepository = new LoginClient();
export const recipeRepository = new RecipeClient();
export const recipeRequestRepository = new RecipeRequestClient();
export const searchResultRepository = new SearchResultClient();
