import { Alert } from "@mui/material";

const Notification = ({ message }) => {
	return (
		<Alert sx={{ marginBottom: 2, marginTop: 2 }} severity={message.status}>
			{message.content}
		</Alert>
	);
};

export default Notification;
