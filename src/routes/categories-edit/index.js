import { 
    useState, 
    useEffect 
} from 'react'
import { 
    Link, 
    useParams 
} from "react-router-dom";
import { 
    useSetRecoilState, 
    useRecoilValueLoadable 
} from 'recoil';
import AnalyzeCategory from '../categories-analyze';
import {
    Box,
    TextField,
    Button,
    Container,
    Radio,
    Card,
    CardContent,
    CardActions
} from '@mui/material'
import { 
    appMessageState,
    viewCategoryAtom
} from '../../state'
import { CategoriesService } from '../../services';

const CategoriesEdit = () => {
    const params = useParams()
    const setAppMessage = useSetRecoilState(appMessageState);
    const currentCategoryAtom = useRecoilValueLoadable(viewCategoryAtom(params.category_id));
    const [category, setCategory] = useState({
        id: 0,
        name: '',
        analyze_category: false
    });

    useEffect(() => {
        if(currentCategoryAtom.state === "hasValue") {
            setCategory(currentCategoryAtom.contents);
        }
    }, [currentCategoryAtom.state, currentCategoryAtom.contents]);


    const handleCategoryChange = (value, type) => {
        const currentCategoryValues={...category};
        currentCategoryValues[type] = value;
        setCategory(currentCategoryValues)
      }

    const saveCategory = e => {
        const updateCategory = {
            name: category.name,
            analyze_category: category.analyze_category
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
                <Card variant="outlined">
                    <CardContent>
                        <TextField 
                            label="Category Name" 
                            name='category'
                            fullWidth
                            value={category.name}
                            onChange={(evt) => handleCategoryChange(evt.target.value, 'name')}
                            variant='outlined' />
                        <Box>
                            Analyze Recipes from this Category?
                            <Radio
                                checked={category.analyze_category === true}
                                onChange={(evt) => handleCategoryChange(evt.target.value, 'analyze_category')}
                                value={true}
                            /> Yes
                            <Radio
                                checked={category.analyze_category === false}
                                onChange={(evt) => handleCategoryChange(evt.target.value, 'analyze_category')}
                                value={false}
                            /> No
                        </Box>
                    </CardContent>
                    <CardActions>
                        <Button onClick={saveCategory} variant="text">Save</Button>
                    </CardActions>
                </Card>

                {category.analyze_category === true &&
                    <Box style={{margin: '15px 0px 0px 0px'}}>
                        <AnalyzeCategory category_id={category.id} />
                    </Box>  
                } 
            </Box>
        </Container>
    )
}

export default CategoriesEdit;