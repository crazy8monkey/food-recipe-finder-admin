import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { Recipe, RecipeDetail, Ingredient } from "../model/recipe";
import { IRecipeRepository } from "../repository/recipe-repository";
import { useEffect, useState } from 'react';
import { Category } from '../model/category';

export const useGetRecipeInfo = (
    repository: IRecipeRepository,
    id?: string
) => {
    const recipeDetail = useGetRecipe(repository, id);
    const recipeIngredients = useGetRecipeIngredients(repository, id);
    const recipeInstructions = useGetRecipeInstructions(repository, id);
    const recipeDescription = useGetRecipeDescription(repository, id);
    const relatedRecipes = useGetRelatedRecipes(repository, id);
    const categories = useGetRecipeCategories(repository, id)
    

    const [recipe, setRecipe] = useState<Recipe>();
    const [recipeCategories, setRecipeCategories] = useState<Category[]>([]);
    const [ingredients, setIngredients] = useState<Ingredient[]>([])
    const [instructions, setInstructions] = useState<string[]>([])
    const [description, setDescription] = useState<string>('')
    const [associatedRecipes, setAssociatedRecipes] = useState<Recipe[]>([]);
    
    const isError = recipeDetail.isError || recipeIngredients.isError || recipeInstructions.isError || recipeDescription.isError || relatedRecipes.isError || categories.isError;
    const isLoading = recipeDetail.isLoading || recipeIngredients.isLoading || recipeInstructions.isLoading || recipeDescription.isLoading || relatedRecipes.isLoading || categories.isError;
    const isFetched = recipeDetail.isFetched || recipeIngredients.isFetched || recipeInstructions.isFetched || recipeDescription.isFetched || relatedRecipes.isFetched || categories.isFetched;

    useEffect(() => {
        if(recipeDetail.data) {
            const recipe: Recipe = recipeDetail.data;
            setRecipe(recipe)
        }
    }, [recipeDetail.data])

    useEffect(() => {
        if(recipeIngredients.data) {
            setIngredients(recipeIngredients.data);
        }
    }, [recipeIngredients.data])

    useEffect(() => {
        if(recipeInstructions.data) {
            setInstructions(recipeInstructions.data);
        }
    }, [recipeInstructions.data])

    useEffect(() => {
        if(recipeDescription.data) {
            setDescription(recipeDescription.data);
        }
    }, [recipeDescription.data])

    useEffect(() => {
        if(relatedRecipes.data) {
            setAssociatedRecipes(relatedRecipes.data);
        }
    }, [relatedRecipes.data])

    useEffect(() => {
        if(categories.data) {
            setRecipeCategories(categories.data);
        }
    }, [categories.data])


    

    
    return {
        isError, 
        isLoading,
        isFetched,
        recipe,
        setRecipe,
        recipeCategories, 
        setRecipeCategories,
        associatedRecipes, 
        setAssociatedRecipes,
        ingredients, 
        setIngredients,
        instructions, 
        setInstructions,
        description, 
        setDescription
    }
}

const useGetRecipe = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Recipe> => {
    return useQuery({
        queryKey:['recipe', id],
        queryFn:() => repository.getRecipe(Number(id)),
        enabled: !!id
    })
}


const useGetRecipeIngredients = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Ingredient[]> => {
    return useQuery({
        queryKey:['recipe-ingredients', id],
        queryFn:() => repository.getIngredientsList(Number(id)),
        enabled: !!id
    })
}


const useGetRecipeInstructions = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<string[]> => {
    return useQuery({
        queryKey:['recipe-instructions', id],
        queryFn:() => repository.getInstructions(Number(id)),
        enabled: !!id
    })
}

const useGetRecipeDescription = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<string> => {
    return useQuery({
        queryKey:['recipe-description', id],
        queryFn:() => repository.getDescription(Number(id)),
        enabled: !!id
    })
}

const useGetRelatedRecipes = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Recipe[]> => {
    return useQuery({
        queryKey:['related-recipes', id],
        queryFn:() => repository.getRelatedRecipes(Number(id)),
        enabled: !!id
    })
}

const useGetRecipeCategories = (
    repository: IRecipeRepository,
    id?: string
): UseQueryResult<Category[]> => {
    return useQuery({
        queryKey:['recipe-categories', id],
        queryFn:() => repository.getCategories(Number(id)),
        enabled: !!id
    })
}