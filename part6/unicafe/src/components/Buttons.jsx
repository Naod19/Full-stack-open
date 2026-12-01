import { useStatsControls } from "../store";

const Buttons = () => {
	const { postiveUpdater, negativeUpdater, neutralUpdater } =
		useStatsControls();
	return (
		<div>
			<h2>give feedback</h2>
			<button type="button" onClick={postiveUpdater}>
				good
			</button>
			<button type="button" onClick={neutralUpdater}>
				neutral
			</button>
			<button type="button" onClick={negativeUpdater}>
				bad
			</button>
		</div>
	);
};

export default Buttons;
