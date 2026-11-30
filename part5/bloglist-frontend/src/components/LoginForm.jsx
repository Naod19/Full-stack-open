import { Button, TextField } from "@mui/material";

const formStyle = {
	display: "flex",
	flexDirection: "column",
	width: "fit-content",
	gap: 10,
};

const LoginForm = ({
	onSubmit,
	usernameValue,
	onUsernameChange,
	passwordValue,
	onPasswordChange,
}) => {
	return (
		<div>
			<h3>Login into the application</h3>
			<form onSubmit={onSubmit} style={formStyle}>
				<div>
					<TextField
						variant="filled"
						label="username"
						type="text"
						value={usernameValue}
						onChange={({ target }) =>
							onUsernameChange(target.value)
						}
					/>
				</div>
				<div>
					<TextField
						variant="filled"
						label="password"
						type="password"
						value={passwordValue}
						onChange={({ target }) =>
							onPasswordChange(target.value)
						}
					/>
				</div>
				<Button variant="contained" type="submit">
					login
				</Button>
			</form>
		</div>
	);
};

export default LoginForm;
