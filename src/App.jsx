import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import './App.css';
import Home from './Components/Home';
import Header from './Components/Header';
import AddMovie from './Components/AddMovie';
import EditMovie from './Components/EditMovie';
import SingleMovie from './Components/SingleMovie';
import SignIN from './Components/SignIN/SignIn';
import SignUP from './Components/SignIN/SignUp';
import { useSelector } from 'react-redux';

function App() {
  const { user } = useSelector(state => state.userReducer);
  const location = useLocation();

  // Define public routes that don't require login
  const publicRoutes = ['/signIn', '/signUp'];

  // Check if current route is public
  const isPublicRoute = publicRoutes.includes(location.pathname);

  // Redirect to /signIn if trying to access protected route without login
  if (!user && !isPublicRoute) {
    return <Navigate to="/signIn" />;
  }

  return (
    <>
      {/* Show Header only if user is logged in */}
      {user && <Header />}

      <Routes>
        {/* Public Routes */}
        <Route path="/signIn" element={<SignIN />} />
        <Route path="/signUp" element={<SignUP />} />

        {/* Protected Routes */}
        {user && (
          <>
            <Route path="/" element={<Home />} />
            <Route path="/add-movie" element={<AddMovie />} />
            <Route path="/edit-movie/:id" element={<EditMovie />} />
            <Route path="/single-movie/:id" element={<SingleMovie />} />
          </>
        )}
      </Routes>
    </>
  );
}

export default App;
