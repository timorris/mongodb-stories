import NavBar from '../NavBar';
import Sticky from 'react-stickynode';
import { Outlet } from 'react-router-dom';

const Layout = () => {
	return (
		<>
			<Sticky enabled={true} top={0}>
				<NavBar />
			</Sticky>
			<main className="flex flex-col gap-8 my-4">
				<Outlet />
			</main>
		</>
	);
};

export default Layout;