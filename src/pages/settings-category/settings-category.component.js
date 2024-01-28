import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import { Link } from "react-router-dom";
import { useParams } from 'react-router-dom';
import Radio from '@mui/material/Radio';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import AnalyzeCategory from '../settings-category-analyze/analyze-category.component';

import { useSetRecoilState, useRecoilStateLoadable } from 'recoil';
import { viewCategoryAtom } from '../../state/settings'
import { appMessageState } from '../../state/app'


import CategoriesService from '../../services/categories.service';

const SettingsCategories = () => {
    const params = useParams()
    const [currentCategory, setCategory] = useRecoilStateLoadable(viewCategoryAtom(params.category_id));
    const setAppMessage = useSetRecoilState(appMessageState);
    
    const handleCategoryChange = (value, type) => {
        const category={...currentCategory.contents};
        if(type == "analyze_category") {
            category[type] = JSON.parse(value.toLowerCase());;
        } else {
            category[type] = value;
        }
        
        setCategory(category)
      }

    const saveCategory = e => {
        const updateCategory = {
            name: currentCategory.contents.name,
            analyze_category: currentCategory.contents.analyze_category
        }
        
        CategoriesService.Update(params.category_id, updateCategory).then((response) => {
            setAppMessage((oldMessage) => "Category Updated");
        })
    }

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/settings/category'>Categories</Link> &gt; Categories
            </Box>
            <Box style={{margin: '15px 0px'}}>
                {currentCategory.state === "hasError" && 
                    <Box>There is some problem!</Box>
                }

                {currentCategory.state === "loading" && 
                    <Box>Loading...</Box>
                }
                {currentCategory.state === "hasValue" && 
                    <>
                        <Card variant="outlined">
                            <CardContent>
                                <TextField 
                                    label="Category Name" 
                                    name='category'
                                    fullWidth
                                    value={currentCategory.contents.name || ""}
                                    onChange={(evt) => handleCategoryChange(evt.target.value, 'name')}
                                    variant='outlined' />
                                    <Box>
                                        Analyze Recipes from this Category?
                                        <Radio
                                            checked={currentCategory.contents.analyze_category == true}
                                            onChange={(evt) => handleCategoryChange(evt.target.value, 'analyze_category')}
                                            value={true}
                                        /> Yes
                                        <Radio
                                            checked={currentCategory.contents.analyze_category == false}
                                            onChange={(evt) => handleCategoryChange(evt.target.value, 'analyze_category')}
                                            value={false}
                                        /> No
                                    </Box>
                            </CardContent>
                            <CardActions>
                                <Button onClick={saveCategory} variant="text">Save</Button>
                            </CardActions>
                        </Card>
                        
                        {currentCategory.contents.analyze_category === true &&
                            <Box style={{margin: '15px 0px 0px 0px'}}>
                                <AnalyzeCategory category_id={currentCategory.contents.id} />
                            </Box>  
                        }
                    </>               
                }
                
            </Box>
        </Container>
    )
}

export default SettingsCategories;