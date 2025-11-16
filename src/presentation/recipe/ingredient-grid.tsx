import { Box, Checkbox, Container, List, ListItemButton, ListItemIcon, ListItemText, Paper, TextField } from "@mui/material";
import { Nutrition } from "../../domain/model/nutrition";
import { useState } from "react";


interface IngredientGridProperties {
    items: Nutrition[];
    checkedItems: number[];
    handleToggle:(nutrition_id: number) => void;
}

const IngredientGrid = (props: IngredientGridProperties) => {
    const { items, checkedItems, handleToggle } = props;
    const [filterText, setFilterText] = useState("");

    
    const filteredItems: Nutrition[] = items.filter((item: Nutrition) =>
        item.name.toLowerCase().includes(filterText.toLowerCase())
    );

    return (
        <Container>
            <Box sx={{ p: 1 }}>
                <TextField
                    size="small"
                    fullWidth
                    placeholder="Search…"
                    value={filterText}
                    onChange={(e) => setFilterText(e.target.value)}
                />
            </Box>
            <Box sx={{ height: 500, overflow: 'auto' }}>
                <List dense component="div" role="list">
                
                    {filteredItems.map((value: Nutrition) => {
                        const labelId = `transfer-list-item-${value.id}-label`;

                        return (
                            <ListItemButton
                                key={value.id as number}
                                role="listitem"
                                onClick={() => handleToggle(value.id as number)}
                            >
                                <ListItemIcon>
                                    <Checkbox
                                        checked={checkedItems.includes(value.id as number)}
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
            </Box>
        </Container>
    )   
}

export default IngredientGrid;