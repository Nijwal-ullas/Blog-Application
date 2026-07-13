import { useNavigate } from "react-router-dom";
import "../styles/Blog.css"

function BlogList(){
    const navigate = useNavigate();
    const blogs = [
        {
            title: "React Basics",
            content: "React is a JavaScript library for building user interfaces."
        },
        {
            title: "Firebase Authentication",
            content: "Firebase makes authentication easy with email and password."
        },
        {
            title: "Context API",
            content: "Context API helps share data between components."
        }
    ];
    return(
        <div className="blog-container">
           <h1>Blog Application</h1>
           <button className="add-blog-btn" onClick={()=>navigate("/add")}>Add blog</button>
           {blogs.map((blog,index)=>{
            return(
                <div className="blog-card" key={index}>
                    <h2>{blog.title}</h2>
                    <p>{blog.content}</p>

                    <button onClick={()=>navigate("/edit/:id")}>Edit</button>
                    <button>Delete</button>
                </div>
            )
           })}
        </div>
    )
}
export default BlogList;