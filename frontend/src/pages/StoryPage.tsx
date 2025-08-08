import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useStoryState } from "../store/story";
import { HiOutlineHandThumbUp } from "react-icons/hi2";
import { Link } from "react-router-dom";
import StoryCommentsForm from '../StoryCommentsForm';
import useUser from '../hooks/useUser';

interface Story {
	name: string;
	title: string;
	slug: string;
	description: string;
	likes?: number;
	content: string[];
	comments?: { writtenBy: string, content: string }[];
}

const initStory = {
	name: '',
	title: '',
	slug: '',
	description: '',
	likes: 0,
	content: [],
	comments: []
};

const StoryPage : React.FC = () => {

	const { user, isLoading } = useUser();

	const {name} = useParams();
	const { fetchStory, likeStory } = useStoryState();
	const [currentStory, setCurrentStory] = useState<Story | null>(initStory);

	const handleLikeClick = async () => {
		if (!currentStory?.name) { 
			console.log('no currentStory.name');
			return;
		}

		const token = user && (await user.getIdToken());
		
		const result = await likeStory(currentStory.name, token || '');
		if (result.data) {
			setCurrentStory(result.data);
		}
	};

	useEffect(() => {
		const loadStory = async () => {
			if (!name) return;
			const story = await fetchStory(name);
			setCurrentStory(story);
		};
		
		loadStory();
	}, [name, fetchStory]);

	if (!currentStory) {
		return (
			<div className="text-white text-center text-xl">
				Loading...
			</div>
		);
	}

	return (
		<>
			<h1 className="text-white text-center text-3xl">{currentStory.title}</h1>
			<section className="flex flex-col gap-3 lg:max-w-3xl lg:mx-auto text-white px-8 lg:px-0">
				<p className="text-xl mb-8"><em>{currentStory.description}</em></p>
				<div className="content">
					{currentStory.content.map((paragraph, index) => (
						<p key={index} className="text-xl my-4">{paragraph}</p>
					))}
				</div>
				<p className="text-[#10acf1] flex flex-col mt-4">
					{currentStory.likes} {" "} {currentStory.likes === 1 ? 'Like' : 'Likes'}
				</p>
				<p className="text-[#10acf1] flex flex-col">
					{
						user && (
							<Link to={`/stories/${name}`} onClick={() => handleLikeClick()} > <HiOutlineHandThumbUp /> </Link>
						)
					}
				</p>
			</section>
			<StoryCommentsForm story={currentStory} />
		</>
	);
};

export default StoryPage;