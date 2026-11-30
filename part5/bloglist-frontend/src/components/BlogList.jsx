import { Link } from "react-router-dom";

const BlogList = ({ blogs }) => {
	const blogsSorted = [...blogs].sort((a, b) => b.likes - a.likes);
	return (
		<div>
			{blogs.length === 0 ? <h1>No Blogs to display</h1> : <h1>Blogs</h1>}
			<ul>
				{blogsSorted.map((blog) => (
					<li key={blog.id}>
						<Link to={`/blogs/${blog.id}`}>
							{blog.title} by {blog.author}
						</Link>
					</li>
				))}
			</ul>
		</div>
	);
};

export default BlogList;
