import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Loader from '../ui/Loader.jsx';

export default function ProtectedRoute({ children, ownerOnly = false }) {
  const { token, user, loading } = useSelector((state) => state.auth);

  if (loading) {
    return <Loader label="Checking access" />;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (ownerOnly && user?.role !== 'owner') {
    return (
      <section className="page-section container center-message">
        <h1>Access denied</h1>
        <p>This area is reserved for the Supun Banupiya .</p>
      </section>
    );
  }

  return children;
}
