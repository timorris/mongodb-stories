import NavBar from '../NavBar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
	return (
		<>
			<NavBar />
			<main className="flex flex-col gap-8 my-4">
				<Outlet />
			</main>
		</>
	);
};

export default Layout;