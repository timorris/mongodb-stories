import { useState, useEffect } from 'react';
import { onAuthStateChanged, getAuth, type User } from 'firebase/auth';

const useUser = () => {

	const [isLoading, setIsLoading] = useState(true);
	const [user, setUser] = useState<User | null>(null);

	useEffect(() => {

	  const removeAuthListener = onAuthStateChanged(getAuth(), (user) => {
			setUser(user);
			setIsLoading(false);
		});

		return removeAuthListener;

	}, []);

	return { user, isLoading }
};

export default useUser;