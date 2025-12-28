import { createClient } from "../../lib/server";
import BlogFeed from "./blog-feed";

export const metadata = {
    title: "Blog | Uzbek Blog",
    description: "Read our latest articles, tutorials, and insights about technology and development.",
};

export default async function BlogPage() {
    const supabase = await createClient();

    // Fetch blogs from Supabase
    const { data: blogs, error } = await supabase
        .from("blogs")
        .select("*")

    if (error) {
        console.error("Error fetching blogs:", error);
    }

    return (
        <div className="min-h-screen bg-gray-50/50">
            <BlogFeed initialBlogs={blogs || []} />
        </div>
    );
}