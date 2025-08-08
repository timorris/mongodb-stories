import { useState, useEffect } from 'react';
import { useStoryState } from "./store/story";
import { Link } from 'react-router-dom';
import StoryComments from './StoryComments';
import useUser from './hooks/useUser';

interface Story {
	name: string;
	title: string;
	slug: string;
	description: string;
	likes?: number;
	content: string[];
	comments?: { writtenBy: string, content: string }[];
}

const StoryCommentsForm = ({story} : {story: Story}) => {

	const { user, isLoading } = useUser();

	const { addComment } = useStoryState();

	const [contentText, setContentText] = useState('');
	const [writtenByText, setWrittenByText] = useState('');
	const [currentStory, setCurrentStory] = useState(story);

	useEffect(() => {
		setCurrentStory(story);
	}, [story]);

	const submitComment = async () => {
		const token = user && (await user.getIdToken());
		const updatedStory = await addComment(story.name, writtenByText, contentText, token || '');
		setWrittenByText('');
		setContentText('');
		updatedStory.data && setCurrentStory(updatedStory.data);
	};

	return (
		<section className="self-center w-full text-white lg:max-w-3xl space-y-6 px-8 lg:px-0" >
			{user ? (
			<form className="flex flex-col gap-8 self-center w-full text-white lg:max-w-3xl my-8" 
				onSubmit={async (e) => {
					e.preventDefault();
					if (!story.name) { return }
					await submitComment();
			}}>
				<h3 className="text-2xl font-bold mb-4">Add a Comment</h3>
				<label htmlFor="name" className="flex flex-col text-xl gap-2 focus-within:[#FF6500] focus-within:font-bold">
					Name
					<input className="border-b border-gray-300 focus:border-[#FF6500] outline-none py-2 text-2xl text-white"
						type="text" id="name" value={writtenByText} onChange={(e) => setWrittenByText(e.target.value)} required />
				</label>
				<label htmlFor="comment" className="flex flex-col text-xl gap-2 focus-within:[#FF6500] focus-within:font-bold">
					Commment
					<input className="border-b border-gray-300 focus:border-[#FF6500] outline-none py-2 text-2xl text-white"
						type="text" id="comment" value={contentText} onChange={(e) => setContentText(e.target.value)} required />
				</label>
				<button type="submit" className="text-white bg-[#FF6500] px-4 py-3 rounded text-xl">Add Comment</button>
			</form>
			) : (
				<p className="text-xl text-[#FF6500] text-center font-bold">
					<Link to='/login' className="hover:text-[#10acf1]">Log in</Link> to like/comment 😉 
				</p>
			)}
			{currentStory.comments && currentStory.comments.length > 0 &&
				<StoryComments comments={currentStory.comments} />
			}
		</section>
	);
};

export default StoryCommentsForm;