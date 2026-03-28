import { Box, Button, Checkbox, Container, IconButton, InputAdornment, List, ListItemButton, ListItemIcon, ListItemText, TextField, Typography } from "@mui/material";
import { ChangeEvent, useCallback, useMemo, useState } from "react";
import IngredientAdapter from "../../domain/adapter/ingredient-adapter";
import IngredientClient from "../../api/ingredient-client";
import { useSaveIngredient } from "../../domain/use-case/ingredient/use-save-ingredient";
import ClearIcon from "@mui/icons-material/Clear";
import { Ingredient } from "../../domain/model/ingredient";


interface IngredientGridProperties {
    items: Ingredient[];
    checkedItems: string[];
    handleToggle:(nutrition_id: string) => void;
}

const IngredientGrid = (props: IngredientGridProperties) => {
    
    const { items, checkedItems, handleToggle } = props;

    const ingredientAdapter = useMemo(() => {
        return new IngredientAdapter(new IngredientClient());
    }, [])

    const { mutateAsync: saveNutritionAsync} = useSaveIngredient(ingredientAdapter)

    
    const [filterText, setFilterText] = useState("");

    const filteredItems: Ingredient[] = items.filter((item: Ingredient) =>
        item.name.toLowerCase().includes(filterText.toLowerCase())
    );

    const handleAddNew = useCallback(async() => {
        await saveNutritionAsync({ 
            name: filterText, 
            affiliate_link: ''
        });      
    },[filterText, saveNutritionAsync]);

    return (
        <Container>
            <Box sx={{ p: 1 }}>
                <TextField
                    size="small"
                    fullWidth
                    placeholder="Search…"
                    value={filterText}
                    onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterText(e.target.value)}
                    InputProps={{
                    endAdornment: filterText ? (
                        <InputAdornment position="end">
                            <IconButton onClick={() => setFilterText("")} edge="end" size="small">
                                <ClearIcon />
                            </IconButton>
                        </InputAdornment>
                    ) : null
                    }}
                />
            </Box>
            <Box sx={{ height: 500, overflow: 'auto' }}>
                {filteredItems.length > 0 ? (
                    <List dense component="div" role="list">
                        {filteredItems.map((value: Ingredient) => {
                            const labelId = `transfer-list-item-${value.ingredient_id}-label`;

                            return (
                                <ListItemButton
                                    key={value.ingredient_id}
                                    role="listitem"
                                    onClick={() => handleToggle(value.ingredient_id as string)}
                                >
                                    <ListItemIcon>
                                        <Checkbox
                                            checked={checkedItems.includes(value.ingredient_id as string)}
                                            tabIndex={-1}
                                            disableRipple
                                            inputProps={{
                                                'aria-labelledby': labelId,
                                            }}
                                        />
                                    </ListItemIcon>
                                    <ListItemText id={labelId} primary={value.name as string} />
                                </ListItemButton>
                            );
                        })}
                    </List>
                ) : (
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            height: "100%",
                            gap: 1
                        }}
                    >
                        <Typography variant="body2" color="text.secondary">
                            No results found
                        </Typography>
                        <Button
                            variant="contained"
                            size="small"
                            onClick={handleAddNew}
                        >
                            Add "{filterText}"
                        </Button>
                    </Box>
                )}
            
            </Box>
        </Container>
    )   
}

export default IngredientGrid;