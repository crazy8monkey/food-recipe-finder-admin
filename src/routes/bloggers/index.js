import React, { useEffect } from 'react';
import { Link } from "react-router-dom";
import { useSetRecoilState, useRecoilValueLoadable } from 'recoil';
import {
    Container,
    Typography,
    Box,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TableFooter,
    TablePagination,
    TextField,
    Button,
    IconButton,
    Paper
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete';
import { CategoriesService } from '../../services';
import { 
    appMessageState, 
    bloggerListAdam
} from '../../state'
import BloggerLine from './line'
import { AddButton }  from '../../components';
import { BloggerService } from '../../services';

const BloggerList = () => {

    const setAppMessage = useSetRecoilState(appMessageState);
    const allBloggerListAtom = useRecoilValueLoadable(bloggerListAdam);
    const [bloggerList, setBloggerList] = React.useState([]);
    
    useEffect(() => {
        if(allBloggerListAtom.state === "hasValue") {
            setBloggerList(allBloggerListAtom.contents)
        }
    }, [allBloggerListAtom.state, allBloggerListAtom.contents])


    
    // const saveCategory = () => {
    //     const currentCategories = [...categoriesList];
    //     const categoryPersist = { name: newCategory, analyze_category: 0 }
    //     CategoriesService.Add(categoryPersist).then((response) => {
            
    //         currentCategories.push({
    //             id: response.id,
    //             name: newCategory,
    //             analyze_category: false
    //         });

    //         setNewCategory("");
    //         setCategoriesList(() => [...currentCategories]);
    //         setAppMessage((oldMessage) => "Category Added");
    //     })
    // }

    // const removeCategory = (categoryId) => {
    //     const currentCategories = [...categoriesList];
    //     const categoryIndex = currentCategories.findIndex(category => category.category_id === categoryId);
    //     if(typeof categoryId !== 'string') {
    //         CategoriesService.Remove(categoryId).then((response) => {
    //             currentCategories.splice(categoryIndex, 1);
    //             setCategoriesList(() => [...currentCategories]);
    //             setAppMessage((oldMessage) => "Category Removed");
    //         })
    //     } else {
    //         currentCategories.splice(categoryIndex, 1);
    //         setCategoriesList(() => [...currentCategories]);
    //     }
    // }

    const updateBlogger = (evt, index) => {
        const { value, name } = evt.target;
        const currentBloggers = [...bloggerList];
        const bloggerIndex = {...currentBloggers[index]} 
        bloggerIndex[name] = value;
        currentBloggers.splice(index, 1, bloggerIndex);
        setBloggerList(() => [...currentBloggers]);
    }

    const addBlogger = () => {
        const currentBloggers = [...bloggerList];
        currentBloggers.push({
          id: 0,
          name: '',
          attribution: ''
        }); 
        setBloggerList(() => [...currentBloggers]);
    }

    const saveIngredients = (index, id, blogger, attribution) => {
        const currentBloggers = [...bloggerList];
        const bloggerIndex = {...currentBloggers[index]}
        if(id === 0) {
            BloggerService.Add({blogger, attribution}).then((response) => {
                setAppMessage((oldMessage) => "Blogger Added");
                bloggerIndex["id"] = response.id;
                currentBloggers.splice(index, 1, bloggerIndex);
                setBloggerList(() => [...currentBloggers]);
            });
        } else {
            BloggerService.Update(id, {blogger, attribution}).then((response) => {
                setAppMessage((oldMessage) => "Blogger Saved");
                bloggerIndex["blogger"] = blogger;
                bloggerIndex["attribution"] = attribution;
                currentBloggers.splice(index, 1, bloggerIndex);
                setBloggerList(() => [...currentBloggers]);
            });
        }
    }   
    
    const removeBlogger = (index, id) => {
        BloggerService.Remove(id).then((response) => {
            setAppMessage((oldMessage) => "Blogger Removed");
            const currentBloggers = [...bloggerList];
            currentBloggers.splice(index, 1);
            setBloggerList(() => [...currentBloggers]);
        });
    }

    return (
        <Container>
            <Box style={{margin: '0px 0px 15px 0px'}}>
                <Typography variant='h2'>Bloggers</Typography>
            </Box>

            {bloggerList?.map((blogger, index) => (
                <div style={{ width: '100%', margin: '0px 0px 11px 0px' }} key={index}>
                    <BloggerLine 
                        index={index} 
                        id={blogger.id}
                        blogger={blogger.blogger}
                        attribution={blogger.attribution} 
                        updateBlogger={updateBlogger}
                        saveIngredients={saveIngredients}
                        removeBlogger={removeBlogger}
                    />
                </div>    
            ))}
            <AddButton onClick={() => addBlogger()} text="ADD BLOGGER" />

        </Container>
    )
}

export default BloggerList;