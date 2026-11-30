import { AppBar, Button, Container, Toolbar } from "@mui/material";
import { useEffect, useState } from "react";
import { Link, Route, Routes, useMatch } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Homepage from "./components/Homepage.jsx";
import Note from "./components/Note.jsx";
import NoteForm from "./components/NoteForm.jsx";
import NoteList from "./components/NoteList.jsx";
import Notification from "./components/Notification.jsx";
import noteService from "./services/notes";

const App = () => {
	const [notes, setNotes] = useState([]);
	const [notification, setNotification] = useState(null);

	useEffect(() => {
		noteService.getAll().then((initialNotes) => {
			setNotes(initialNotes);
		});
	}, []);

	const addNote = (noteObject) => {
		noteService.create(noteObject).then((returnedNote) => {
			setNotes(notes.concat(returnedNote));
			setNotification({
				text: `Note ${returnedNote.content} added`,
				type: "success",
			});
			setTimeout(() => {
				setNotification(null);
			}, 3000);
		});
	};

	const deleteNote = (id) => {
		noteService.remove(id).then(() => {
			setNotes(notes.filter((n) => n.id !== id));
		});
	};

	const toggleImportanceOf = async (id) => {
		const note = notes.find((note) => note.id === id);
		const changedNote = { ...note, important: !note.important };

		try {
			const updatedNote = await noteService.update(id, changedNote);
			if (updatedNote) {
				setNotes(
					notes.map((note) => (note.id === id ? updatedNote : note)),
				);
			}
		} catch (error) {
			// setErrorMessage(
			// 	`the note '${note.content}' was already deleted from the server`,
			// );
			// setTimeout(() => {
			// 	setErrorMessage(null);
			// }, 5000);
			setNotes(notes.filter((n) => n.id !== id));
			console.log(error);
		}
	};

	const padding = {
		padding: 5,
	};

	const match = useMatch("/notes/:id");
	const note = match ? notes.find((n) => n.id === match.params.id) : null;

	const style = { "&:hover": { bgcolor: "rgba(255,255,255,0.3)" } };

	return (
		<Container>
			<AppBar position="static">
				<Toolbar>
					<Button color="inherit" component={Link} to="/" sx={style}>
						Home
					</Button>
					<Button
						color="inherit"
						component={Link}
						to="/notes"
						sx={style}
					>
						Notes
					</Button>
					<Button
						color="inherit"
						component={Link}
						to="/create"
						sx={style}
					>
						New note
					</Button>
				</Toolbar>
			</AppBar>
			<Notification notification={notification} />

			<Routes>
				<Route path="/" element={<Homepage />} />
				<Route path="/notes" element={<NoteList notes={notes} />} />
				<Route
					path="/notes/:id"
					element={
						<Note
							note={note}
							toggleImportance={toggleImportanceOf}
							deleteNote={deleteNote}
						/>
					}
				/>
				<Route
					path="/create"
					element={<NoteForm createNote={addNote} />}
				/>
			</Routes>
			<Footer />
		</Container>
	);
};

export default App;
