import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";

const useStatsStore = create((set) => ({
	good: 0,
	bad: 0,
	neutral: 0,
	actions: {
		postiveUpdater: () => set((state) => ({ good: state.good + 1 })),
		negativeUpdater: () => set((state) => ({ bad: state.bad + 1 })),
		neutralUpdater: () => set((state) => ({ neutral: state.neutral + 1 })),
	},
}));

export const useValues = () =>
	useStatsStore(
		useShallow((state) => ({
			good: state.good,
			bad: state.bad,
			neutral: state.neutral,
		})),
	);

export const useStatsControls = () => useStatsStore((state) => state.actions);
