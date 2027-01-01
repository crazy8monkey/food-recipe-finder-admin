import { useParams } from "react-router-dom";
import { SaveBlog } from "../../domain/model/blog";
import { useEffect, useState } from "react";
import { Box, Button, Checkbox, Container, TextField, Typography } from "@mui/material";
import { useRunAction } from "../hooks/use-run-action";
import { useSaveBlogPost } from "../../domain/use-case/blog/use-save-blog-post";
import { blogRepository } from "../../repositories";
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
    HorizontalLine,
    type EditorConfig
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";

const editorConfig: EditorConfig = {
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
};

const emptyPost: SaveBlog = {
    title: "",
    description: "",
    text: "",
    visible: false
};

const BlogPost = () => {
    // Named slug in the route, but it's the post's id
    const { slug: id } = useParams();
    const runAction = useRunAction();
    const { data } = useGetBlogPost(blogRepository, id);
    const { mutateAsync: saveBlogPostAsync, isPending } = useSaveBlogPost(blogRepository);

    const [post, setPost] = useState<SaveBlog>(emptyPost);

    useEffect(() => {
        if (data) setPost(data);
    }, [data]);

    const updatePost = (changes: Partial<SaveBlog>) => setPost((current) => ({ ...current, ...changes }));

    const savePost = () => runAction(
        () => saveBlogPostAsync({ id, post }),
        { success: id ? "Blog Updated" : "Blog Added", failure: "Unable to save blog post" }
    );

    return (
        <Container>
            <Typography variant='h2'>{id ? "Edit" : "Add"} Blog Post</Typography>
            <Box style={{margin: '15px 0px'}}>
                <Checkbox
                    checked={post.visible}
                    onChange={(evt) => updatePost({ visible: evt.target.checked })}
                /> Visible
            </Box>
            <Box>
                <Box style={{margin: '15px 0px'}}>
                    <TextField 
                        label="Post" 
                        name='title'
                        fullWidth
                        value={post.title}
                        onChange={(evt) => updatePost({ title: evt.target.value })}
                        variant='outlined' 
                    />
                </Box>
                <Box>
                    <div>Post Description</div>
                    <textarea
                        aria-label="Post Description"
                        value={post.description}
                        onChange={(evt) => updatePost({ description: evt.target.value })}
                    />
                </Box>
                <Box>
                    <div>Post Content</div>
                    <CKEditor
                        editor={ClassicEditor}
                        data={post.text}
                        config={editorConfig}
                        onChange={(_, editor) => updatePost({ text: editor.getData() })}
                    />
                </Box>
                <Button onClick={savePost} disabled={isPending || (!!id && !data)} variant="text">Save</Button>
            </Box>
        </Container>
    )
}

export default BlogPost;
