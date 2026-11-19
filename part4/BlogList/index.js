const app = require("./app");
const configs = require("./utils/configs");
const logger = require("./utils/logger");

app.listen(configs.PORT, () => {
	if (process.env.NODE_ENV === "test") {
		logger.info(
			`Test server running on port http://localhost:${configs.PORT}`,
		);
		return;
	}
	logger.info(`Server running on port http://localhost:${configs.PORT}`);
});
