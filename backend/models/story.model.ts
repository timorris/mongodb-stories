import mongoose from "mongoose";

const storySchema = new mongoose.Schema({
		name: {	type: String, required: true },
		title: { type: String, required: true },
		slug: { type: String, required: true },
		description: { type: String, required: true },
		likes: { type: Number, required: false, default: 0 },
		likeIds: { type: [String], required: false },
		content: { type: [String], required: true },
		//comments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Comment', default: [] }],
		comments: { type: [
			{
				writtenBy: { type: String, required: true },
				content: { type: String, required: true },
			}], required: false, default: []
	}

}, {
	timestamps: true,
});

const Story = mongoose.model('Story', storySchema);

export default Story;