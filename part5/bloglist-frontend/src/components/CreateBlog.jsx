import { Button, TextField } from "@mui/material";
import { useState } from "react";

const emptyBlog = {
	title: "",
	author: "",
	url: "",
};

const formStyle = {
	display: "flex",
	flexDirection: "column",
	width: "400px",
	gap: 10,
};

const inputStyle = {
	height: "auto",
	width: "100%",
};

const CreateBlog = ({ user, createBlog, notificationTimer }) => {
	const [newBlog, setNewBlog] = useState(emptyBlog);
	// const [isVisible, setIsVisible] = useState(false);

	// useImperativeHandle(ref, () => ({ toggleVisibility }));

	// const toggleVisibility = () => {
	// 	setIsVisible((prev) => !prev);
	// };

	const handleBlogChange = (e) => {
		const { name, value } = e.target;
		setNewBlog((prev) => ({ ...prev, [name]: value }));
	};

	const handleCreateBlog = (e) => {
		e.preventDefault();
		if (user === null) {
			notificationTimer({
				content: "user need to be logged in to create blogs",
				status: "error",
			});
			return;
		}
		createBlog(newBlog);
		setNewBlog(emptyBlog);
	};

	return (
		<form onSubmit={handleCreateBlog} style={formStyle}>
			<h2>Create new</h2>
			<div>
				<TextField
					sx={inputStyle}
					label="Title"
					size="small"
					name="title"
					type="text"
					value={newBlog.title}
					onChange={handleBlogChange}
				/>
			</div>
			<div>
				<TextField
					sx={inputStyle}
					label="Author"
					size="small"
					name="author"
					type="text"
					value={newBlog.author}
					onChange={handleBlogChange}
				/>
			</div>
			<div>
				<TextField
					sx={inputStyle}
					label="Url"
					size="small"
					name="url"
					type="text"
					value={newBlog.url}
					onChange={handleBlogChange}
				/>
			</div>
			<br />
			<Button variant="contained" type="submit">
				Create
			</Button>
		</form>
	);
};

export default CreateBlog;
