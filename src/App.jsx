import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';

import { store } from './store';
import Main from './pages/Main';
import Account from './pages/Account';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
// import Footer from './components/Footer';
// import Navbar from './components/Navbar';
import ContactPage from './pages/ContactPage';
import SettingsPage from './pages/Settings';
import PeoplePage from './pages/PeoplePage';
import SignUpConfirmation from './pages/SignUpConfirmation';
import WelcomePage from './pages/Welcome';
import './App.css';
import SubscriptionPage from './pages/SubscriptionPage';
import SubscriptionCheckoutPage from './pages/SubscriptionCheckout';
import ProfileWrapper from './pages/ProfileWrapper';
import NotFoundPage from './pages/NotFoundPage';
import MultiStepForm from './components/MultiStepForm';
import PageLayout from './components/PageLayout';
// import NoNavbarLayout from './components/NoNavbarLayout';
import AccountSettings from './pages/AccountSettings';
import ChangePasswordForm from './pages/ChangePassword';
import { ThemeProviderWrapper } from './components/ThemeContext';
import FAQPage from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPage';
// import AppbarComponent from './components/AppbarComponent';

function App() {
  return (
    <Provider store={store}>
      <ThemeProviderWrapper>
        <Router>
          {/* <Navbar /> */}
          {/* <AppbarComponent /> */}
          <Routes>
            <Route element={<PageLayout />}>
              <Route path="/" element={<Main />} />
              <Route path="/account" element={<Account />} />
              <Route path="/n/:userId" element={<ProfileWrapper />} />
              {/* </Route>
            <Route element={<NoNavbarLayout />}> */}
              <Route path="/welcome" element={<WelcomePage />} />
              <Route path="/settings/account" element={<AccountSettings />} />
              <Route path="/settings/subscription" element={<SubscriptionPage />} />
              <Route path="/settings/subscription/checkout/:id" element={<SubscriptionCheckoutPage />} />
              <Route path="/people" element={<PeoplePage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/settings/account/changepassword" element={<ChangePasswordForm />} />
              <Route path="/customize/:pageNum" element={<MultiStepForm />} />
              <Route path="/contactus" element={<ContactPage />} />
              <Route path="/404" element={<NotFoundPage />} />
              <Route path="/faqs" element={<FAQPage />} />
              <Route path="/privacypolicy" element={<PrivacyPolicy />} />

              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />
              <Route path="/signup/confirmation" element={<SignUpConfirmation />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
            {/* TODO Account profile where user sees his cards */}
            {/* <Route path="/account" element={<EditProfile />} /> */}
          </Routes>

          {/* <Footer /> */}
        </Router>
      </ThemeProviderWrapper>
    </Provider>
  );
}

export default App;
