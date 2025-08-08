import { Link } from "react-router-dom";

interface Story {
	name: string;
	title: string;
	description: string;
	content: string[];
}

interface StoriesListProps {
	stories: Story[];
}


const StoriesList = ({stories} : StoriesListProps ) => {
	return (
		<section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-6 px-8 2xl:px-0">
			{!stories || stories.length === 0 && (
				<p className="col-span-full text-center text-gray-500">No stories available.</p>
			)}
			{stories.map((story, index) => (
				<div key={index} className="bg-[#1E3E62] text-white px-4 py-6 flex flex-col gap-y-4 rounded">
					<h3 className="font-bold text-xl mb-2">{story.title}</h3>
					<p className="text-white mb-2">{story.description}</p>
					<div className="text-white mb-2">
						<p>{story.content[0].substring(0,100) + ' ...'}</p>
					</div>
					<Link className="text-lg px-3 py-1.5 bg-[#0B192C] rounded self-start" to={`/stories/${story.name}`}>
						Read more
					</Link>
				</div>
			))}
		</section>
	);
};

export default StoriesList;