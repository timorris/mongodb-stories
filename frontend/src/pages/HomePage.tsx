import express from "../assets/express.svg";
import mongodb from "../assets/mongodb.svg";
import nodejs from "../assets/nodejs.svg";
import reactLogo from "../assets/react.svg";

const HomePage = () => {
	return (
		<>
			<h1 className="text-5xl font-bold text-center text-white">MERN Stack App - Stories</h1>
			<p className="text-xl text-gray-200 text-center">Powerful. Flexible. Modern.</p>
			<section className="grid grid-cols-2 place-items-center gap-6 md:grid-cols-4 px-8 lg:px-0">
				<figure className="w-36">
					<img src={mongodb} alt="MongoDB" />
				</figure>
				<figure className="w-36">
					<img src={express} alt="Express" />
				</figure>
				<figure className="w-56">
					<img src={nodejs} alt="Node.js" />
				</figure>
				<figure className="w-36">
					<img src={reactLogo} alt="React" />	
				</figure>
			</section>
		</>
	);
};

export default HomePage;