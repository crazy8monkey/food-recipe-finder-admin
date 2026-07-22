import { useParams } from "react-router-dom";
import { Blog } from "../../domain/model/blog";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Box, Button, Container, TextField, Typography } from "@mui/material";
import { SnackBarContext } from "../../context/snackbar";
import { useSaveBlogPost } from "../../domain/use-case/blog/use-save-blog-post";
import BlogAdapter from "../../domain/adapter/blog-adapter";
import BlogClient from "../../api/blog-client";
import { useGetBlogPost } from "../../domain/use-case/blog/use-get-blog-post";

const BlogPost = () => {
    const params = useParams();
    const { setMessage } = useContext(SnackBarContext);

    const blogAdapter = useMemo(() => {
        return new BlogAdapter(new BlogClient());
    }, []);

    const [blog, setBlog] = useState<Blog>({
        title: ""
    });
    const getBlogPost = useGetBlogPost(blogAdapter, params.slug);

    const { mutateAsync: saveBlogPostAsync} = useSaveBlogPost(blogAdapter)

    const submitBlogPost = useCallback(async() => {
    
        try {
            const updatedBlog: Blog = blog;
    
            if(params.slug) {
                updatedBlog.slug = params.slug
            }
            await saveBlogPostAsync(updatedBlog);
        
            setMessage( params.slug ? "Blog Updated" : "Blog Added");
        
        } catch (err: any) {
          setMessage(err.response?.data?.detail)
        }    
    }, [params, blog, setMessage, saveBlogPostAsync])

    useEffect(() => {
        if(getBlogPost.data) {
            setBlog(getBlogPost.data);
        } 
    }, [getBlogPost.data])

    return (
        <Container>
            <Typography variant='h2'>{params.slug ? "Edit" : "Add"} Blog Post</Typography>
            <Box style={{padding:'20px 0px 0px 0px'}}>
                <Box style={{margin: '15px 0px'}}>
                    <TextField 
                        label="Post" 
                        name='name'
                        fullWidth
                        value={blog.title}
                        onChange={(evt) => {
                            const currentRecipe = {...blog};
                            currentRecipe.title = evt.target.value;
                            setBlog(currentRecipe)
                        }}
                        variant='outlined' 
                    />
                </Box>
                <Button onClick={submitBlogPost} variant="text">Save</Button>        
            </Box>
        </Container>
    )
}

export default BlogPost