import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCredentials } from '../slices/authSlice';
import { useUpdateProfileMutation } from '../slices/usersApiSlice';
import { useToast } from '../components/ToastProvider';

const ProfilePage = () => {
    const { userInfo } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const toast = useToast();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [updateProfile, { isLoading }] = useUpdateProfileMutation();

    useEffect(() => {
        if (userInfo) {
            setName(userInfo.name || '');
            setEmail(userInfo.email || '');
        }
    }, [userInfo]);

    const submitHandler = async (e) => {
        e.preventDefault();

        if (password && password !== confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        try {
            const res = await updateProfile({ name, email, password }).unwrap();
            dispatch(setCredentials(res));
            toast.success('Profile updated');
            setPassword('');
            setConfirmPassword('');
        } catch (error) {
            toast.error(error?.data?.message || error.error || 'Update failed');
        }
    };

    return (
        <div className="container mx-auto px-4 py-8 flex justify-center">
            <div className="w-full max-w-lg bg-white rounded shadow p-6">
                <h1 className="text-2xl font-bold mb-6">My Profile</h1>
                <form onSubmit={submitHandler} className="space-y-4">
                    <input className="w-full px-3 py-2 border rounded" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                    <input className="w-full px-3 py-2 border rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input className="w-full px-3 py-2 border rounded" type="password" placeholder="New Password (optional)" value={password} onChange={(e) => setPassword(e.target.value)} />
                    <input className="w-full px-3 py-2 border rounded" type="password" placeholder="Confirm New Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800" disabled={isLoading}>
                        {isLoading ? 'Saving...' : 'Update'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProfilePage;
