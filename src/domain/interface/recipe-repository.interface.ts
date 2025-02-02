export interface IRecipeRepository {
    remove(id: number): Promise<void>
}