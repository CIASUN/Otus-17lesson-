import { useAppDispatch } from '../hooks';
import { login } from '../store/authSlice';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    dispatch(login());
    navigate('/');
  };

  return (
    <div>
      <h2>Login</h2>
      <button className="btn btn-primary" onClick={handleLogin}>Log In</button>
    </div>
  );
}