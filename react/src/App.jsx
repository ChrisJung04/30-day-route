import { Route, Routes } from 'react-router-dom';
import { useAuth } from './context/useAuth';
import RequireAuth from './components/account/RequireAuth';
import AccountDialog from './components/account/AccountDialog';
import HomePage from './pages/HomePage';
import RoutesPage from './pages/RoutesPage';
import InfoPage from './pages/InfoPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

// Home is open to everyone. Every other page is wrapped in RequireAuth.
// The route finder uses optional :typeId and :regionId so Step 1, Step 2 and
// Step 3 each get their own address and the Back button works between them.
export default function App() {
  const { dialog } = useAuth();

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route element={<RequireAuth />}>
          <Route path="routes/:typeId?/:regionId?" element={<RoutesPage />} />
          <Route path="info" element={<InfoPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      {dialog.isOpen && <AccountDialog />}
    </>
  );
}
