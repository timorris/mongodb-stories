import React, { useEffect } from "react";
import StoriesList from "../StoriesList";
import { useStoryState } from "../store/story";

const StoryListPage : React.FC = () => {

	const { fetchStories, stories} = useStoryState();

	useEffect(() => {
		const loadStories = async () => {
			await fetchStories();
		};
		loadStories();
	}, [fetchStories]);

	return (
		<StoriesList stories={stories} />
	);
};

export default StoryListPage;