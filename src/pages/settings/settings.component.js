import React, { useRef } from 'react';

import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import InputAdornment from '@mui/material/InputAdornment';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import SaveIcon from '@mui/icons-material/Save';
import InputLabel from '@mui/material/InputLabel';
import DeleteIcon from '@mui/icons-material/Delete';

import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
import { settingCategoriesListAtom } from '../../state/settings';
import { appMessageState } from '../../state/app'

import CategoriesService from '../../services/categories.service';

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;
  
    return (
      <div
        role="tabpanel"
        hidden={value !== index}
        id={`simple-tabpanel-${index}`}
        aria-labelledby={`simple-tab-${index}`}
        {...other}
      >
        {value === index && (
          <Box sx={{ p: 3 }}>
            <Typography>{children}</Typography>
          </Box>
        )}
      </div>
    );
  }

const Settings = () => {

    const [tabIndex, setTabIndex] = React.useState(0);
    const [categories, setCategories] = useRecoilStateLoadable(settingCategoriesListAtom());
    const setAppMessage = useSetRecoilState(appMessageState);

    const generateUUID = () => { // Public Domain/MIT
        var d = new Date().getTime();//Timestamp
        var d2 = ((typeof performance !== 'undefined') && performance.now && (performance.now()*1000)) || 0;//Time in microseconds since page-load or 0 if unsupported
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
            var r = Math.random() * 16;//random number between 0 and 16
            if(d > 0){//Use timestamp until depleted
                r = (d + r)%16 | 0;
                d = Math.floor(d/16);
            } else {//Use microseconds since page-load if supported
                r = (d2 + r)%16 | 0;
                d2 = Math.floor(d2/16);
            }
            return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
        });
    }

    const handleTabChange = (event, newValue) => {
        setTabIndex(newValue);
    };

    const addCategory = () => {
        const currentCategories = [...categories.contents];
        currentCategories.push({
            category_id: generateUUID(),
            category: ''
        }); 
        setCategories(() => [...currentCategories]);
    }

    const handleCategoryChange = (evt, id) => {
        const currentCategories = [...categories.contents];
        const categoryIndex = currentCategories.findIndex(category => category.category_id == id);
        const { value } = evt.target;
        const currentCategory = {...currentCategories[categoryIndex]};
        currentCategory.category = value;
        currentCategories.splice(categoryIndex, 1, currentCategory);
    
        setCategories(() => [...currentCategories]);
    }

    const saveCategory = (category) => {
        const currentCategories = [...categories.contents];
        const currentCategory = { "category": category.category }
        if(typeof category.category_id === 'string') {            
            CategoriesService.Add(currentCategory).then((response) => {
                const categoryIndex = currentCategories.findIndex(category => category.category_id == category.category_id);
                const currentCategory = {...currentCategories[categoryIndex]};
                currentCategory.category_id = response.data.category_id;
                currentCategories.splice(categoryIndex, 1, currentCategory);
                setCategories(() => [...currentCategories]);
                setAppMessage((oldMessage) => response.message);
            })
        } else {
            CategoriesService.Update(category.category_id, currentCategory).then((response) => {
                const categoryIndex = currentCategories.findIndex(category => category.category_id == category.category_id);
                const currentCategory = {...currentCategories[categoryIndex]};
                currentCategory.category = category.category;
                currentCategories.splice(categoryIndex, 1, currentCategory);
                setCategories(() => [...currentCategories]);
                setAppMessage((oldMessage) => response.message);
            })
        }
    }

    const removeCategory = (categoryId) => {
        const currentCategories = [...categories.contents];
        if(typeof categoryId !== 'string') {
            CategoriesService.Remove(categoryId).then((response) => {
                const categoryIndex = currentCategories.findIndex(category => category.category_id == categoryId);
                const currentCategory = {...currentCategories[categoryIndex]};
                currentCategory.category_id = response.data.category_id;
                currentCategories.splice(categoryIndex, 1);
                setCategories(() => [...currentCategories]);
                
                setAppMessage((oldMessage) => "Category Removed");
            })
        } else {
            const categoryIndex = currentCategories.findIndex(category => category.category_id == categoryId);
            const currentCategory = {...currentCategories[categoryIndex]};
            currentCategories.splice(categoryIndex, 1);
            setCategories(() => [...currentCategories]);
        }
        
    }

    return (
        <Container>
            <Typography variant='h2'>Settings</Typography>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <Tabs value={tabIndex} onChange={handleTabChange} aria-label="basic tabs example">
                    <Tab label="Categories"/>
                </Tabs>
            </Box>
            <CustomTabPanel value={tabIndex} index={0}>
                {categories.state === "hasError" && 
                    <Box>There is some problem!</Box>
                }

                {categories.state === "loading" && 
                    <Box>Loading...</Box>
                }

                {categories.state === "hasValue" && 
                    <>
                        {categories.contents?.map((category, index) => (
                            <Box key={category.category_id} style={{margin: '10px 0px'}}>
                                <FormControl sx={{ width: '100%' }} 
                                    variant="outlined"
                                    name="category"
                                    onChange={(evt) => handleCategoryChange(evt, category.category_id)}>
                                    <InputLabel>Category Name</InputLabel>
                                    <OutlinedInput
                                        type='text'
                                        value={category.category}
                                        endAdornment={
                                        <InputAdornment position="end">
                                            <IconButton onClick={() => saveCategory(category)}>
                                                <SaveIcon />
                                            </IconButton>
                                            <IconButton onClick={() => removeCategory(category.category_id)}>
                                                <DeleteIcon />
                                            </IconButton>
                                        </InputAdornment>
                                        }
                                        label="Category Name"
                                    />
                                </FormControl>
                            </Box>
                        ))}
                    </>
                }

                <Box onClick={addCategory} className="addItemBtn">ADD CATEGORY</Box>
            </CustomTabPanel>
        </Container>
    )
}

export default Settings;