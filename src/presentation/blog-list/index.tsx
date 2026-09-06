import { Box, Button, Container, IconButton, Typography } from "@mui/material";
import PaginationContainer from "../components/pagination-container";
import { Blog } from "../../domain/model/blog";
import { Link } from "react-router-dom";
import { useCallback, useContext, useMemo } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import BlogAdapter from "../../domain/adapter/blog-adapter";
import BlogClient from "../../api/blog-client";
import { useGetBlogPosts } from "../../domain/use-case/blog/use-get-blog-posts";
import { useRemoveBlogPost } from "../../domain/use-case/blog/use-delete-blog-post";
import { SnackBarContext } from "../../context/snackbar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye } from '@fortawesome/free-solid-svg-icons';

const BlogList = () => {

    const { setMessage } = useContext(SnackBarContext);

    const blogAdapter = useMemo(() => {
        return new BlogAdapter(new BlogClient());
    }, []);

    const blogList = useGetBlogPosts(blogAdapter);
    const { mutateAsync: removeBlogPostAsync } = useRemoveBlogPost(blogAdapter)

    const removeBlog = useCallback(async(slug: string) => {
        await removeBlogPostAsync(slug);     
        setMessage("Blog Post Removed");
    }, [setMessage, removeBlogPostAsync])

    const columns = [  
        { 
            key: "title", 
            label: "Post",
            filterable: true,
            render: (row: Blog) => (
                <Link to={`/blog/edit/${row.blogger_id}`}>
                    {row.title}
                </Link>
            ),
        },
         { 
            key: "visible", 
            label: "Visible",
            filterable: true,
            render: (row: Blog) => row.visible && (
                <div style={{fontSize:'20px', color: '#11b0fb'}}>
                    <FontAwesomeIcon icon={faEye} />
                </div>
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