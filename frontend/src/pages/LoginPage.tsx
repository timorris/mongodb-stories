import { useState } from 'react'
import { signInWithEmailAndPassword, getAuth } from 'firebase/auth';
import { Link, useNavigate  } from 'react-router-dom';

const LoginPage = () => {
	const [email, setEmail] = useState(''); 
	const [password, setPassword] = useState(''); 
	const [error, setError] = useState('');

	const navigate = useNavigate();

	const login = async () => {


		try {
			await signInWithEmailAndPassword(getAuth(), email, password)
			navigate('/stories');
		}
		catch (e) {
			if (e == null) return;
			setError(e instanceof Error ? e.message : String(e));
		}
	};

	return (
		<form className="flex flex-col gap-8 self-center w-full text-white lg:max-w-3xl my-8"
			onSubmit={(e) => {
				e.preventDefault();
				if (!email || !password) { return }
				login();
			}}>
				<h3 className="text-4xl font-bold mb-4 text-white">Log In</h3>

				{error && (<p className="text-[#FF6500] text-4xl font-bold my-4">{error}</p>)}

				<label className="flex flex-col text-xl gap-2 focus-within:text-[#FF6500] focus-within:font-bold"
					htmlFor="email">
						Email Address
						<input className="border-b border-gray-300 focus:border-[#FF6500] outline-none py-2 text-2xs text-white"
							id="email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							required />
				</label>

				<label className="flex flex-col text-xl gap-2 focus-within:text-[#FF6500] focus-within:font-bold"
					htmlFor="password">
						Password
						<input className="border-b border-gray-300 focus:border-[#FF6500] outline-none py-2 text-2xs text-white"
							id="password"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							required />
					</label>

					<button className="text-white bg-[#FF6500] px-4 py-3 rounded text-xl mt-4" type="submit">
						Log In
					</button>
				<Link to='/create-account' className="text-white text-xl mt-4 hover:text-[#10acf1]">
					No account yet? Sign up here.
				</Link>
		</form>
	);
};

export default LoginPage;