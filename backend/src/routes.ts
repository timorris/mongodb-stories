import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import Story from "../models/story.model";
import admin from 'firebase-admin';

interface AuthRequest extends Request {
  user?: admin.auth.DecodedIdToken;
}

// Firebase auth middleware function
const authMiddleware = async (req: AuthRequest, res: Response, next: NextFunction) => {
	const {authtoken} = req.headers;

	if (authtoken && Array.isArray(authtoken) ? authtoken[0] !== '' : authtoken !== '') {
		const token = (Array.isArray(authtoken) ? authtoken[0] : authtoken);

		if (token !== '') {
			const user = await admin.auth().verifyIdToken(token!);
			req.user = user;
		}
		else {
			res.sendStatus(403);
		}
		next();
	}
	else {
		res.sendStatus(400);
	}
};

export async function registerRoutes(app: Express): Promise<Server> {

		app.get('/api/stories', async (req: Request, res: Response) => {
			try {
				const stories = await Story.find({});
				res.status(200).json({ success: true, message: 'Successfully fetched Stories', data: stories });
			}
			catch (err: any) {
				console.error('Error fetching stories: ', err);
				return res.status(500).json({ success: false, message: 'Server Error', error: err.message });
			}
		});

		app.get('/api/stories/:name', async (req: Request, res: Response) => {
				const { name } = req.params;

				try {
					const story = await Story.findOne({ name });
					res.status(200).json({ success: true, message: 'Story Name: ' + name, data: story });
				}
				catch (err: any) {
						console.error(`Error fetching story (${name}): `, err);
						res.status(500).json({ success: false, message: 'Server Error', error: err.message });
				}
		});

		app.put('/api/stories/:name/like', authMiddleware, async (req: AuthRequest, res: Response) => {

				const { name } = req.params;
				const uid = req.user?.uid as string;
				const story = await Story.findOne({ name });

				const likeIds = story?.likeIds || [];

				const canLike = uid && !likeIds.includes(uid);

				try {
					if (canLike) {
						const updatedStory = await Story.findOneAndUpdate({name}, 
							{ 
								$inc: {likes: 1},
								$push: {likeIds: uid}
						}, { returnDocument: "after" });
						res.status(200).json({ success: true, message: 'Successfully incremented likes', data: updatedStory });
					}
					else {
						res.status(403).json({ success: false, message: 'Cannot Like a Story more than once.' });
					}
				}
				catch (err: any) {
					console.error('Error in Likes update: ', err);
					res.status(500).json({ success: false, message: 'Server Error', error: err.message });
				}
		});

		app.post('/api/stories/:name/comments', async (req: Request, res: Response) => {
				const { name } = req.params;
				const { writtenBy, content } = req.body;

				const newComment = { writtenBy, content };

				try {
					const updatedStory = await Story.findOneAndUpdate({name}, {$push: {comments: newComment}}, { returnDocument: "after"});
					res.status(200).json({ success: true, message: 'Successfully added comment', data: updatedStory });
				}
				catch (err: any) {
					console.error('Error in Likes update: ', err);
					res.status(500).json({ success: false, message: 'Server Error', error: err.message });
				}
		});

		app.post('/api/stories', async (req: Request, res: Response) => {

				try {
						const storyData = req.body;
						const { name, title, slug, description, content, comments, likes } = storyData;
						if (!name || !title || !slug || !description || !content) {
								return res.status(400).send({ success: false, message: 'All fields are required' });
						}
						const newStory = new Story({ name, title, slug, description, content, comments: comments || [], likes: likes || 0	});
						await newStory.save();
						res.status(201).json({ success: true, message: 'Story created successfully', data: newStory });
				} catch (err: any) {
						console.error('Error creating story: ', err);
						res.status(500).json({ success: false, message: 'Server Error', error: err.message });
				}
			});

		const httpServer = createServer(app);

		return httpServer;
}