import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import ReactGA from 'react-ga4';
import Navbar from './Navbar';

ReactGA.initialize('G-9BDCKW37ZP');
export default function PageLayout() {
  const location = useLocation();
  // const excludedRoutes = ['/settings'];
  useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: location.pathname });
  }, [location]);
  return (
    <main style={{ background: 'rgb(152 178 187)' }}>
      <Navbar />
      <Outlet />
    </main>
  );
}
