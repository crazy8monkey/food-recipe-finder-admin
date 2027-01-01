import { Box, Button, Container, IconButton, Typography } from "@mui/material";
import PaginationContainer from "../components/pagination-container";
import { Blog } from "../../domain/model/blog";
import { Link } from "react-router-dom";
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { blogRepository } from "../../repositories";
import { useGetBlogPosts } from "../../domain/use-case/blog/use-get-blog-posts";
import { useRemoveBlogPost } from "../../domain/use-case/blog/use-remove-blog-post";
import { useRunAction } from "../hooks/use-run-action";

const BlogList = () => {
    const runAction = useRunAction();
    const blogList = useGetBlogPosts(blogRepository);
    const { mutateAsync: removeBlogPostAsync } = useRemoveBlogPost(blogRepository);

    const removeBlog = (slug: string) => runAction(
        () => removeBlogPostAsync(slug),
        { success: "Blog Post Removed", failure: "Unable to remove blog post" }
    );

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
            render: (row: Blog) => row.visible && <VisibilityIcon sx={{ color: '#11b0fb' }} />,
        },
        { 
            key: "remove", 
            label: "",
            render: (row: Blog) => (
                <IconButton edge="end" aria-label="delete" onClick={() => removeBlog(row.slug)}>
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
                    <Button component={Link} to="/blog/add" variant="text">ADD BLOG POST</Button>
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
