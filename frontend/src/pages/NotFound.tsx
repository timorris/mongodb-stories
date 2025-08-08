import React from 'react'

const NotFound = () => {
	return (
		<section className="flex flex-col gap-y-4 justify-center items-center h-screen">
			<div className="text-center">
				<h1 className="text-4xl font-bold mb-4 text-[#FF6500]">404 - Page Not Found</h1>
				<p className="text-2xl text-white">The page you are looking for does not exist.</p>
			</div>
		</section>
	);
};

export default NotFound;