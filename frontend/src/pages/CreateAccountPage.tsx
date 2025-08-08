import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth';

const CreateAccountPage = () => {
	const [email, setEmail] = useState(''); 
	const [password, setPassword] = useState(''); 
	const [confirmPassword, setConfirmPassword] = useState('');
	const [error, setError] = useState('');

	const navigate = useNavigate();

	const createAccount = async () => {

		if (password !== confirmPassword) {
			setError('Passwords do not match');
			return;
		}

		try {
			await createUserWithEmailAndPassword(getAuth(), email, password);
			navigate('/stories');
		}
		catch (e) {
			if (e == null) return;
			setError(e instanceof Error ? e.message : String(e));
			return;
		}
	};

	return (
		<form className="flex flex-col gap-8 self-center w-full text-white lg:max-w-3xl my-8"
			onSubmit={async (e) => {
				e.preventDefault();
				if (!email || !password) { return }
				await createAccount();
			}}>
				<h3 className="text-4xl font-bold mb-4 text-white">Create Account</h3>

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

				<label className="flex flex-col text-xl gap-2 focus-within:text-[#FF6500] focus-within:font-bold"
					htmlFor="confirm-password">
						Confirm Password
						<input className="border-b border-gray-300 focus:border-[#FF6500] outline-none py-2 text-2xs text-white"
							id="confirm-password"
							type="password"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							required />
					</label>

					<button className="text-white bg-[#FF6500] px-4 py-3 rounded text-xl mt-4" type="submit">
						Create Account
					</button>
					<Link to='/login' className="text-white text-xl mt-4 hover:text-[#10acf1]">
						Have an account? Sign in here.
					</Link>
		</form>
	);
};

export default CreateAccountPage;