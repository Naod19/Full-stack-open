import {
	Paper,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import loginService from "../services/login.js";
import noteService from "../services/notes";
import LoginForm from "./LoginForm.jsx";
import Notification from "./Notification";
import Togglable from "./Togglable.jsx";

const NoteList = ({ notes }) => {
	const [showAll, setShowAll] = useState(true);
	const [errorMessage, setErrorMessage] = useState(null);
	const [user, setUser] = useState(null);

	const noteFormRef = useRef();

	useEffect(() => {
		const loggedUserJSON = window.localStorage.getItem("loggedNoteappUser");

		if (loggedUserJSON) {
			const user = JSON.parse(loggedUserJSON);
			setUser(user);
			noteService.setToken(user.token);
		}
	}, []);

	const handleLogin = async (credentials) => {
		try {
			const user = await loginService.login(credentials);

			window.localStorage.setItem(
				"loggedNoteappUser",
				JSON.stringify(user),
			);

			noteService.setToken(user.token);
			setUser(user);
		} catch (error) {
			console.log(error.response.data);
			setErrorMessage(error.response.data.error);
			setTimeout(() => {
				setErrorMessage(null);
			}, 5000);
		}
	};

	const loginForm = () => {
		return (
			<div>
				<Togglable buttonLabel="log in">
					<LoginForm login={handleLogin} />
				</Togglable>
			</div>
		);
	};

	const noteToShow = showAll ? notes : notes.filter((note) => note.important);

	return (
		<div>
			<h1>Notes</h1>
			<Notification message={errorMessage} />
			<TableContainer component={Paper}>
				<Table>
					<TableHead>
						<TableRow>
							<TableCell>content</TableCell>
							<TableCell>user</TableCell>
							<TableCell>important</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{notes.map((note) => (
							<TableRow key={note.id}>
								<TableCell>
									<Link to={`/notes/${note.id}`}>
										{note.content}
									</Link>
								</TableCell>
								<TableCell>{note.user.name}</TableCell>
								<TableCell>
									{note.important ? "yes" : ""}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</div>
	);
};

export default NoteList;
