import { Navigate } from 'react-router-dom';

export const RootRedirectPage = () => {
  return <Navigate to="/auth" replace />;
};
