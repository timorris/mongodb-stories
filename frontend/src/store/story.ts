import { create } from 'zustand';

interface Story {
	name: string;
	title: string;
	slug: string;
	description: string
	likes: number;
	likeIds: string[];
	content: string[];
	comments: { writtenBy: string, content: string }[];
}

interface StoryResponse {
	success: boolean;
	message: string;
	data?: Story;
}

interface StoryState {
	stories: Story[];
	story: Story;
	setStories: (stories: Story[]) => void;
	setStory: (story: Story) => void;
	fetchStory: (name: string) => Promise<Story>;
	fetchStories: () => Promise<Story[]>;
	createStory: (story: Story) => Promise<StoryResponse>;
	likeStory: (name: string, token: string) => Promise<StoryResponse>;
	addComment: (name: string, writtenBy: string, content: string, token: string) => Promise<StoryResponse>;
}

export const useStoryState = create<StoryState>()(
	(set) => ({
		stories: [],
		story: {
			name: '',
			title: '',
			slug: '',
			description: '',
			likes: 0,
			likeIds: [],
			content: [],
			comments: []
		},
		setStories: (stories) => set({ stories }),
		setStory: (story) => set({story}),
		fetchStory: async (name) => {
			const res = await fetch(`http://localhost:5000/api/stories/${name}`);
			const data = await res.json();
			if (res.ok) {
				set({ story: data.data});
				return data.data;
			}
			else {
				console.error('Failed to fetch stories.', data.message);
				return [];
			}
		},
		fetchStories: async () => {
			const res = await fetch('http://localhost:5000/api/stories');
			const data = await res.json();
			if (res.ok) {
				set({ stories: data.data });
				return data.data;
			}
			else {
				console.error('Failed to fetch stories.', data.message);
				return [];
			}
		},
		createStory: async (story) => {
			if (!story.name || !story.title || !story.slug || !story.description || story.content.length < 1) {
				const response: StoryResponse = {
					success: false,
					message: 'All fields are required.'
				};
				return response;
			}
			const newStory: Story = {
				name: story.name,
				title: story.title,
				slug: story.slug,
				likes: story.likes,
				likeIds: story.likeIds,
				description: story.description,
				content: story.content,
				comments: story.comments
			};
			const res = await fetch('http://localhost:5000/api/stories', {
				method: 'POST',
				headers: { 
					'Content-Type': 'application/json'
				},
				body: JSON.stringify(newStory)
			});

			const data = await res.json();

			if (res.ok) {
				set((state) => ({
					stories: [...state.stories, data.data],
				}));
				const success: StoryResponse = {
					success: data.success,
					message: data.message
				};
				return success;
			}

			const failure: StoryResponse = {
				success: false,
				message: data.message || 'Failed to create Story.'
			};

			return failure;
		},
		likeStory: async (name, token) => {
			if (!name) {
				const response: StoryResponse = {
					success: false,
					message: 'Story name is required.'
				};
				return response;
			}

			const res = await fetch(`http://localhost:5000/api/stories/${name}/like`, {
				method: 'PUT',
				headers: {
					'authtoken': token
				} 
			});

			const data = await res.json();

			if (res.ok) {
				const success: StoryResponse = {
					success: data.success,
					message: data.message,
					data: data.data
				};
				set({ story: data.data});
				return success;
			}

			const failure: StoryResponse = {
				success: false,
				message: data.message || 'Failed to add Like.'
			};

			return failure;
		},
		addComment: async (name, writtenBy, content, token) => {
			if (!name || !writtenBy || !content) {
				const response: StoryResponse = {
					success: false,
					message: 'Story name, writtenBy and content are required.'
				};
				return response;
			}

			const newComment = {
				writtenBy: writtenBy,
				content: content
			};

			const res = await fetch(`http://localhost:5000/api/stories/${name}/comments`, {
				method: 'POST',
				headers: { 
					'Content-Type': 'application/json',
					'authtoken': token
				},
				body: JSON.stringify(newComment)
			});

			const data = await res.json();

			if (res.ok) {
				const success: StoryResponse = {
					success: data.success,
					message: data.message,
					data: data.data
				};
				set({ story: data.data});
				return success;
			}

			const failure: StoryResponse = {
				success: false,
				message: data.message || 'Failed to add Comment.'
			};

			return failure;	
		}
	})
);