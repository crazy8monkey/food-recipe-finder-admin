import { Box, Button, Container, IconButton, Typography } from "@mui/material";
import PaginationContainer from "../components/pagination-container";
import { Blog } from "../../domain/model/blog";
import { Link } from "react-router-dom";
import { useCallback, useMemo } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import BlogAdapter from "../../domain/adapter/blog-adapter";
import BlogClient from "../../api/blog-client";
import { useGetBlogPosts } from "../../domain/use-case/blog/use-get-blog-posts";

const BlogList = () => {

    const blogAdapter = useMemo(() => {
        return new BlogAdapter(new BlogClient());
    }, []);

    const blogList = useGetBlogPosts(blogAdapter)

    const removeBlog = useCallback(async(recipeId: string) => {
        //await removeRecipeAsync(recipeId);     
        //setMessage("Recipe Removed");
    }, [])

    const columns = [  
        { 
            key: "title", 
            label: "Post",
            filterable: true,
            render: (row: Blog) => (
                <Link to={`/recipes/edit/${row.slug}`}>
                    {row.title}
                </Link>
            ),
        },
        { 
            key: "remove", 
            label: "",
            render: (row: Blog) => (
                <IconButton edge="end" aria-label="delete" onClick={() => removeBlog(row.slug as string)}>
                    <DeleteIcon />
                </IconButton>
            )
        },
    ];

    return (
        <>
            <Container>
                <Box style={{margin: '0px 0px 15px 0px'}}>
                    <Typography variant='h2'>Blog Posts</Typography>
                </Box>
                <Box>
                    <Button href="/blog/add" variant="text">ADD BLOG POST</Button>
                </Box>
            </Container>
            <PaginationContainer 
                queryResult={blogList} 
                columns={columns} 
                rowKey="slug" 
            />
        </>   
    )
}

export default BlogList;