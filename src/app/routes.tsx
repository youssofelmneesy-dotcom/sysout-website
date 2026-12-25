import { createBrowserRouter } from 'react-router';
import MainSite from './pages/MainSite';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/Privacypolicy';
import TermsOfService from './pages/TermsOfService';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainSite,
  },
  {
    path: '/home',
    Component: MainSite,
  },
  {
    path: '/faq',
    Component: FAQ,
  },
  {
    path: '/privacy-policy',
    Component: PrivacyPolicy,
  },
  {
    path: '/terms-of-service',
    Component: TermsOfService,
  },
]);


