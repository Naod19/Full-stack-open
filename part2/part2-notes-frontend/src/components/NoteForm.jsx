import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const NoteForm = ({ createNote }) => {
	const [newNote, setNewNote] = useState("");
	const navigate = useNavigate();

	const addNote = (e) => {
		e.preventDefault();
		createNote({
			content: newNote,
			important: true,
		});
		navigate("/notes");
		setNewNote("");
	};

	return (
		<div>
			<h2>Create a new note</h2>
			<form
				onSubmit={addNote}
				style={{
					display: "flex",
					flexDirection: "column",
					width: "fit-content",
				}}
			>
				<TextField
					label="note content"
					value={newNote}
					onChange={(e) => setNewNote(e.target.value)}
				/>
				<Button
					type="submit"
					variant="contained"
					style={{ marginTop: 10 }}
				>
					Save
				</Button>
			</form>
		</div>
	);
};

export default NoteForm;
