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
    //const [analyze, setAnalyze] = React.useState('yes');


    const handleAnalyzeCategory = (event) => {
        const category={...currentCategory.contents};
        const updateCategoryValue = event.target.value === "yes" ? 1 : 0
        category.analyze_category = updateCategoryValue;
        setCategory(category);
    };

    const saveCategory = e => {
        const updateCategory = {
            category: currentCategory.contents.category,
            analyze_category: currentCategory.contents.analyze_category
        }
        
        CategoriesService.Update(params.category_id, updateCategory).then((response) => {
            setAppMessage((oldMessage) => response.message);
        })
    }

    return (
        <Container>
            <Box style={{margin: '15px 0px'}}>
                <Link to='/settings'>Settings</Link> &gt; Viewing Category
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
                                    value={currentCategory.contents.category || ""}
                                    onChange={(evt) => setCategory(currentCategoryStatus => ({ category: evt.target.value, currentCategoryStatus }))}
                                    variant='outlined' />
                                    <Box>
                                        Analyze Recipes from this Category?
                                        <Radio
                                            checked={currentCategory.contents.analyze_category === 1}
                                            onChange={handleAnalyzeCategory}
                                            value="yes"
                                        /> Yes
                                        <Radio
                                            checked={currentCategory.contents.analyze_category === 0}
                                            onChange={handleAnalyzeCategory}
                                            value="no"
                                        /> No
                                    </Box>
                            </CardContent>
                            <CardActions>
                                <Button onClick={saveCategory} variant="text">Save</Button>
                            </CardActions>
                        </Card>
                        
                        {currentCategory.contents.analyze_category === 1 &&
                            <Box style={{margin: '15px 0px 0px 0px'}}>
                                <AnalyzeCategory category_id={currentCategory.contents.category_id} />
                            </Box>
                            
                        }
                    </>               
                }
                
            </Box>
        </Container>
    )
}

export default SettingsCategories;