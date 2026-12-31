import { Box, Button, Checkbox, IconButton, InputAdornment, List, ListItemButton, ListItemIcon, ListItemText, TextField, Typography } from "@mui/material";
import { ChangeEvent, KeyboardEvent, useCallback, useContext, useMemo, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import IngredientAdapter from "../../domain/adapter/ingredient-adapter";
import IngredientClient from "../../api/ingredient-client";
import { useSaveIngredient } from "../../domain/use-case/ingredient/use-save-ingredient";
import { Ingredient } from "../../domain/model/ingredient";
import { SnackBarContext } from "../../context/snackbar";

interface IngredientGridProperties {
    items: Ingredient[];
    checkedItems: string[];
    handleToggle:(ingredient: Ingredient) => void;
}

// Exact matches first, then names starting with the search, then the rest
const matchRank = (name: string, search: string) => {
    const lowerName = name.toLowerCase();
    if (lowerName === search) return 0;
    return lowerName.startsWith(search) ? 1 : 2;
}

const IngredientGrid = (props: IngredientGridProperties) => {
    
    const { items, checkedItems, handleToggle } = props;
    const { setMessage } = useContext(SnackBarContext);

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const { mutateAsync: saveIngredientAsync, isPending } = useSaveIngredient(ingredientAdapter)

    const [filterText, setFilterText] = useState("");
    const newName = filterText.trim();
    const search = newName.toLowerCase();

    const filteredItems = useMemo(() => items
        .filter((item) => item.name.toLowerCase().includes(search))
        .sort((a, b) =>
            matchRank(a.name, search) - matchRank(b.name, search) || a.name.localeCompare(b.name)
        ), [items, search]);

    const checkedIds = useMemo(() => new Set(checkedItems), [checkedItems]);
    const isChecked = (item: Ingredient) => checkedIds.has(item.ingredient_id as string);

    // An empty list means the ingredients have not loaded, so we can't tell what is new
    const canCreate = search !== "" && items.length > 0
        && !items.some((item) => item.name.trim().toLowerCase() === search);

    const handleAddNew = useCallback(async() => {
        try {
            const created = await saveIngredientAsync({ 
                name: newName, 
                affiliate_link: ''
            });
            if (created?.ingredient_id) {
                handleToggle({ ...created, name: newName });
            }
            setFilterText("");
        } catch (err: any) {
            setMessage(err.response?.data?.detail ?? "Unable to add ingredient");
        }
    },[newName, saveIngredientAsync, handleToggle, setMessage]);

    const handleKeyDown = (evt: KeyboardEvent) => {
        if (evt.key !== "Enter" || evt.nativeEvent.isComposing || !search) return;
        evt.preventDefault();

        const topMatch = filteredItems[0];
        if (topMatch) {
            if (!isChecked(topMatch)) handleToggle(topMatch);
            setFilterText("");
        } else if (canCreate && !isPending) {
            handleAddNew();
        }
    };

    return (
        <Box>
            <Box>
                <TextField
                    size="small"
                    fullWidth
                    label="Find an ingredient"
                    value={filterText}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    helperText={search
                        ? `${filteredItems.length} of ${items.length} match. Press Enter to add the top result.`
                        : "Start typing to see ingredients"}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                </InputAdornment>
                            ),
                            endAdornment: filterText ? (
                                <InputAdornment position="end">
                                    <IconButton aria-label="Clear search" onClick={() => setFilterText("")} edge="end" size="small">
                                        <ClearIcon fontSize="small" />
                                    </IconButton>
                                </InputAdornment>
                            ) : null
                        }
                    }}
                />
                {canCreate && (
                    <Button
                        fullWidth
                        variant="outlined"
                        size="small"
                        startIcon={<AddIcon />}
                        disabled={isPending}
                        onClick={handleAddNew}
                        sx={{ mt: 1, textTransform: 'none' }}
                    >
                        Create "{newName}"
                    </Button>
                )}
            </Box>
            {search && (
                <Box sx={{ maxHeight: 420, overflow: 'auto', mt: 1 }}>
                    {filteredItems.length > 0 ? (
                        <List dense disablePadding component="div" role="group" aria-label="Ingredients">
                            {filteredItems.map((item) => {
                                const checked = isChecked(item);

                                return (
                                    <ListItemButton
                                        key={item.ingredient_id}
                                        role="checkbox"
                                        aria-checked={checked}
                                        selected={checked}
                                        onClick={() => handleToggle(item)}
                                    >
                                        <ListItemIcon sx={{ minWidth: 36 }} aria-hidden>
                                            <Checkbox
                                                edge="start"
                                                size="small"
                                                checked={checked}
                                                tabIndex={-1}
                                                disableRipple
                                                sx={{ p: 0.5 }}
                                            />
                                        </ListItemIcon>
                                        <ListItemText primary={item.name} />
                                    </ListItemButton>
                                );
                            })}
                        </List>
                    ) : (
                        <Typography variant="body2" color="text.secondary" align="center" sx={{ p: 4 }}>
                            No matching ingredients
                        </Typography>
                    )}
                </Box>
            )}
        </Box>
    )   
}

export default IngredientGrid;
