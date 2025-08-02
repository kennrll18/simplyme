// @TODO - remove unused vars
/* eslint-disable no-unused-vars */
import React from 'react';
import { Route, withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import EditProfile from './pages/EditProfile';
import SignUp from './pages/SignUp';
import Footer from './components/Footer';
import ProfileView from './pages/ProfileView';
import ContactPage from './pages/ContactPage';
import SettingsPage from './pages/Settings';

function RoutesApp({ location }) {
  // Array of excluded routes to hide navbar/footer
  const excludedRoutes = ['/admin/dashboard', '/admin/products'];

  return (
    <>
      {!excludedRoutes.includes(location.pathname) && <Navbar />}
      <Route exact path="/" element={<Home />} />
      <Route path="/profile" element={<EditProfile />} />
      <Route path="/n/:userId" element={<ProfileView />} />
      <Route path="/contactus" element={<ContactPage />} />

      {!excludedRoutes.includes(location.pathname) && <Footer />}
    </>
  );
}

RoutesApp.propTypes = {
  location: PropTypes.shape({
    pathname: PropTypes.string.isRequired,
  }).isRequired,
};

// withRouter gives access to location props
export default withRouter(RoutesApp);
