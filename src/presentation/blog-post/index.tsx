import { useParams } from "react-router-dom";
import { Blog } from "../../domain/model/blog";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Box, Button, Checkbox, Container, TextField, Typography } from "@mui/material";
import { SnackBarContext } from "../../context/snackbar";
import { useSaveBlogPost } from "../../domain/use-case/blog/use-save-blog-post";
import BlogAdapter from "../../domain/adapter/blog-adapter";
import BlogClient from "../../api/blog-client";
import { useGetBlogPost } from "../../domain/use-case/blog/use-get-blog-post";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
    ClassicEditor,
    Essentials,
    Paragraph,
    Bold,
    Italic,
    Underline,
    Link,
    List,
    Heading,
    Image,
    ImageToolbar,
    ImageUpload,
    Table,
    TableToolbar,
    HorizontalLine
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";


const BlogPost = () => {
    const params = useParams();
    const { setMessage } = useContext(SnackBarContext);

    const blogAdapter = useMemo(() => {
        return new BlogAdapter(new BlogClient());
    }, []);

    const [blog, setBlog] = useState<Blog>({
        blogger_id: "",
        title: "",
        description: "",
        text: "",
        visible: false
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
            <Box style={{margin: '15px 0px'}}>
                <Checkbox
                    checked={blog.visible}
                    onChange={(evt) => {
                        const currentBlog = {...blog}
                        currentBlog.visible = evt.target.checked ? true : false
                        setBlog(currentBlog);
                    }}
                /> Visible                
            </Box>
            <Box style={{padding:'0px 0px 0px 0px'}}>
                <Box style={{margin: '15px 0px'}}>
                    <TextField 
                        label="Post" 
                        name='title'
                        fullWidth
                        value={blog.title}
                        onChange={(evt) => {
                            const currentBlog = {...blog};
                            currentBlog.title = evt.target.value;
                            setBlog(currentBlog)
                        }}
                        variant='outlined' 
                    />
                </Box>
                <Box>
                    <div>Post Description</div>
                    <textarea 
                        value={blog.description}
                        onChange={(evt) => {
                            const currentBlog = {...blog};
                            currentBlog.description = evt.target.value;
                            setBlog(currentBlog)
                        }}
                    />
                </Box>
                <Box>
                    <div>Post Content</div>
                    <CKEditor
                        editor={ClassicEditor}
                        data={blog?.text ?? ""}
                        config={{
                            licenseKey: "GPL",
                            plugins: [
                                Link, Essentials, Paragraph,
                                Bold, Italic, Underline,
                                List, Heading, Image,
                                ImageToolbar, ImageUpload, Table,
                                TableToolbar, HorizontalLine
                            ],
                            toolbar: [ 
                                "undo", "redo", "|",
                                "heading", "|",
                                "bold", "italic", "underline", "|",
                                "link", "bulletedList", "numberedList", "|",
                                "horizontalLine"
                            ],
                            image: {
                                toolbar: [
                                    "imageTextAlternative",
                                    "imageStyle:inline",
                                    "imageStyle:block"
                                ]
                            },
                            table: {
                                contentToolbar: [
                                    "tableColumn",
                                    "tableRow",
                                    "mergeTableCells"
                                ]
                            },
                            link: {
                                addTargetToExternalLinks: true,
                                defaultProtocol: "https://"
                            }
                        }}
                        onChange={(event, editor) => {
                            const data = editor.getData();

                            setBlog(prev => {
                                if (!prev) return prev;

                                return {
                                    ...prev,
                                    text: data
                                };
                            });
                        }}
                    />
                </Box>
                <Button onClick={submitBlogPost} variant="text">Save</Button>        
            </Box>
        </Container>
    )
}

export default BlogPost