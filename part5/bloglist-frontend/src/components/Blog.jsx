import { useMatch } from "react-router-dom";

const btnStyle = {
	width: "fit-content",
	backgroundColor: "red",
	color: "white",
	border: "none",
	borderRadius: 5,
	padding: "5px 10px",
};

const blogStyle = {
	display: "flex",
	flexDirection: "column",
	padding: 10,
	gap: 5,
};

const Blog = ({ blogs, user, handleLikeUpdate, onDelete }) => {
	// const [visible, setVisible] = useState(false);

	// const toggleVisibility = () => {
	// 	setVisible((prev) => !prev);
	// };
	const urlMatch = useMatch("/blogs/:id");

	const blog =
		urlMatch && blogs.find((blog) => blog.id === urlMatch.params.id);

	if (!blog) {
		return null;
	}

	return (
		<div style={blogStyle} className="blog">
			<h2 className="visible-section">
				{blog.title}
				{/* <button
					className="show-hide-btn"
					type="button"
					onClick={toggleVisibility}
				>
					{visible ? "hide" : "view"}
				</button>*/}
			</h2>
			<a href={blog.url}>{blog.url}</a>
			<span>
				likes: {blog.likes}{" "}
				<button type="button" onClick={() => handleLikeUpdate(blog.id)}>
					Like
				</button>
			</span>
			<span>Added by {blog.user.username}</span>
			{user?.userId === blog.user.id && (
				<button
					style={btnStyle}
					type="button"
					onClick={() => onDelete(blog.id)}
				>
					remove
				</button>
			)}
		</div>
	);
};

export default Blog;
