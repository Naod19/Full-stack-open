const Note = ({ note, toggleImportance }) => {
	const label = note.important ? "make not important" : "make important";

	return (
		<li className="note">
			Your awesome note: {note.content}
			<button type="button" onClick={() => toggleImportance(note.id)}>
				{label}
			</button>
		</li>
	);
};

export default Note;
