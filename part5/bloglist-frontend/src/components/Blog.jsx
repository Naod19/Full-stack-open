import { Button, Card, CardContent, CardHeader } from "@mui/material";

const blogStyle = {
	display: "flex",
	flexDirection: "column",
	marginTop: "15px",
};

const Blog = ({ blog, user, handleLikeUpdate, onDelete }) => {
	// const [visible, setVisible] = useState(false);

	// const toggleVisibility = () => {
	// 	setVisible((prev) => !prev);
	// };

	if (!blog) {
		return null;
	}

	return (
		<Card sx={blogStyle} className="blog">
			<CardHeader title={blog.title} sx={{ padding: "16px 0 0 16px" }} />
			<CardContent
				sx={{
					display: "flex",
					gap: "5px",
					flexDirection: "column",
					color: "rgba(0,0,0, 0.6)",
					padding: "10px 16px 16px 16px",
				}}
			>
				<span>by {blog.author}</span>
				<a href={blog.url}>{blog.url}</a>

				<span>Added by {blog.user.username}</span>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 10,
						color: "rgba(0,0,0)",
						marginTop: 5,
					}}
				>
					<span>
						{blog.likes} {blog.likes === 1 ? "like" : "likes"}
					</span>
					{user && (
						<Button
							variant="outlined"
							type="button"
							onClick={() => handleLikeUpdate(blog.id)}
						>
							Like
						</Button>
					)}
					{user && user.userId === blog.user.id && (
						<Button
							color="error"
							variant="outlined"
							type="button"
							onClick={() => onDelete(blog.id)}
						>
							remove
						</Button>
					)}
				</div>
			</CardContent>
		</Card>
	);
};

export default Blog;
