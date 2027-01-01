export interface SaveBlog {
    title: string;
    description: string;
    text: string;
    visible: boolean;
}

export interface Blog extends SaveBlog {
    blogger_id: string;
    slug: string;
}
