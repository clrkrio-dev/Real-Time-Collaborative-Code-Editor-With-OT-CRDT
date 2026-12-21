import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Brand from '../components/ui/Brand.jsx';
import Button from '../components/ui/Button.jsx';
import Icon from '../components/ui/Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import '../styles/login.css';

export default function SignedOutPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    logout();
  }, [logout]);

  return (
    <div className="signedout">
      <div className="signedout__card">
        <div className="signedout__brand"><Brand /></div>
        <div className="signedout__icon"><Icon name="check" size={26} stroke={2.4} /></div>
        <h1>You’ve been signed out</h1>
        <p>You can sign in again to continue to the workspace.</p>
        <Button size="lg" block onClick={() => navigate('/login', { replace: true })}>Sign in again</Button>
      </div>
    </div>
  );
}
