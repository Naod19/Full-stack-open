import { AppBar, Button, Container } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useMatch, useNavigate } from "react-router-dom";
import Blog from "./components/Blog";
import BlogList from "./components/BlogList";
import CreateBlog from "./components/CreateBlog";
import LoginForm from "./components/LoginForm";
import Notification from "./components/Notification";
import blogService from "./services/blogs";
import loginService from "./services/login";

const navStyle = {
	display: "flex",
	flexDirection: "row",
	alignItems: "center",
	justifyContent: "space-between",
	paddingLeft: 3,
	paddingRight: 3,
};

const App = () => {
	const [blogs, setBlogs] = useState([]);
	const [username, setUsername] = useState("");
	const [password, setPassword] = useState("");
	const [user, setUser] = useState(null);
	const [notification, setNotification] = useState(null);

	const blogFormRef = useRef();
	const navigate = useNavigate();

	useEffect(() => {
		const fetchBlogs = async () => {
			const blogs = await blogService.getAll();
			setBlogs(blogs);
		};

		fetchBlogs();
	}, []);

	useEffect(() => {
		const userInJSON = localStorage.getItem("userLoggedIn");
		if (!userInJSON) return;

		const user = JSON.parse(userInJSON);
		setUser(user);
		blogService.setToken(user.token);
	}, []);

	const notificationTimer = (notification) => {
		setNotification(notification);
		setTimeout(() => {
			setNotification(null);
		}, 3000);
	};

	const handleCreateBlog = async (newBlog) => {
		try {
			const createdBlog = await blogService.createBlog(newBlog);

			if (createdBlog) {
				// blogFormRef.current.toggleVisibility();
				setBlogs((prev) => [...prev, createdBlog]);
				notificationTimer({
					content: `A new blog '${createdBlog.title}' by ${createdBlog.author} added`,
					status: "success",
				});
				navigate("/");
			}
		} catch (error) {
			if (error?.response?.data?.error === "Token exipred") {
				return notificationTimer({
					content: "Login token expired, please log in back",
					status: "error",
				});
			}

			notificationTimer({
				content: `${error?.response?.data.error}`,
				status: "error",
			});
			console.error(error?.response.data);
		}
	};

	const handleLikeUpdate = async (blogId) => {
		const blogToUpdate = blogs.find((blog) => blog.id === blogId);
		try {
			const returnedBlog = await blogService.updateBlog(blogId);
			if (returnedBlog) {
				setBlogs((prev) =>
					prev.map((blog) =>
						blog.id === blogToUpdate.id ? returnedBlog : blog,
					),
				);
			}
		} catch (error) {
			notificationTimer({
				content: error?.response?.data?.error,
				status: "error",
			});
			console.log(error.response);
		}
	};

	const handleDeleteBlog = async (blogId) => {
		const blogToDelete = blogs.find((blog) => blog.id === blogId);
		const confirmation = window.confirm(
			`Remove blog ${blogToDelete.title} by ${blogToDelete.author}`,
		);

		if (confirmation) {
			await blogService.deleteBlog(blogId);
			setBlogs(blogs.filter((blog) => blog.id !== blogId));
			navigate("/");
		}
	};

	const handleLogin = async (e) => {
		e.preventDefault();
		try {
			const user = await loginService.login({ username, password });
			localStorage.setItem("userLoggedIn", JSON.stringify(user));
			blogService.setToken(user.token);
			setUser(user);
			navigate("/");
			setUsername("");
			setPassword("");
			notificationTimer({
				content: `${user.username} is logged in`,
				status: "success",
			});
		} catch (error) {
			notificationTimer({
				content: "Wrong username or password",
				status: "error",
			});
			console.error(error.response.data);
		}
	};

	const handleLogout = () => {
		localStorage.removeItem("userLoggedIn");
		setUser(null);
		blogService.setToken(null);
	};

	const urlMatch = useMatch("/blogs/:id");

	const blog =
		urlMatch && blogs.find((blog) => blog.id === urlMatch.params.id);

	return (
		<Container>
			<AppBar position="static" sx={navStyle}>
				<div>
					<h3>Blog App</h3>
				</div>
				<div>
					<Button color="inherit" component={Link} to="/">
						Blogs
					</Button>
					{user ? (
						<>
							<Button
								color="inherit"
								component={Link}
								to="/create"
							>
								New Blog
							</Button>
							<Button
								color="inherit"
								type="button"
								onClick={handleLogout}
							>
								Logout
							</Button>
						</>
					) : (
						<Button color="inherit" component={Link} to="/login">
							Login
						</Button>
					)}
				</div>
			</AppBar>
			<div>
				{notification && <Notification message={notification} />}
				<Routes>
					<Route path="/" element={<BlogList blogs={blogs} />} />
					<Route
						path="/login"
						element={
							<LoginForm
								onSubmit={handleLogin}
								usernameValue={username}
								onUsernameChange={setUsername}
								passwordValue={password}
								onPasswordChange={setPassword}
							/>
						}
					/>
					<Route
						path="/blogs/:id"
						element={
							<Blog
								blog={blog}
								user={user}
								handleLikeUpdate={handleLikeUpdate}
								onDelete={handleDeleteBlog}
							/>
						}
					/>
					<Route
						path="/create"
						element={
							<CreateBlog
								createBlog={handleCreateBlog}
								user={user}
								notificationTimer={notificationTimer}
							/>
						}
					/>
				</Routes>
			</div>
		</Container>
	);
};

export default App;
