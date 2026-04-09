import { RouterProvider, createBrowserRouter } from 'react-router';
import { MainCalendarPage } from './pages/MainCalendarPage';
import { ProfilePage } from './components/ProfilePage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainCalendarPage />,
  },
  {
    path: '/profile',
    element: <ProfilePage />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}