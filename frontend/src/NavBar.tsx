import { getAuth, signOut } from "firebase/auth";
import { Link, useNavigate } from 'react-router-dom';
import useUser from "./hooks/useUser";

const NavBar = () => {

	const { user, isLoading } = useUser();

	const navigate = useNavigate();

	return (
		<nav className="px-4 py-8 bg-[#FF6500] w-full 2xl:rounded-b">
			<ul className="flex justify-between flex-wrap gap-x-8 gap-y-4 text-white font-bold sm:justify-center sm:gap-x-16 *:text-xl">
				<li>
					<Link to="/" className="hover:text-[#0b182b]">Home</Link>
				</li>
				<li>
					<Link to="/stories" className="hover:text-[#0b182b]">Stories </Link>
				</li>
				{
					isLoading ? (<li>Loading...</li>) : (
						<>
						{user && (
							<li>User: {" "} <span className="text-[#0B192C] ml-4">{user?.email}</span></li>
						)} 
						<li>
							{ user ? (
									<button className="hover:text-[#0b182b]" onClick={() => { signOut(getAuth()); navigate('/'); }}>Log Out</button>
								) : (
									<button className="hover:text-[#0b182b]" onClick={() => navigate('/login')}>Login In</button>
								) }
						</li>
						</>
					)
				}
			</ul>
		</nav>
	);
};

export default NavBar;