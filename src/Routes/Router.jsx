import { createBrowserRouter } from 'react-router-dom';

import ErrorPage from '../components/ErrorPage.jsx';
import MainLayout from '../layout/MainLayout.jsx';
import Home from '../Pages/Home.jsx';
import Login from "../Pages/Login.jsx"
import  Signup  from "../Pages/Signup.jsx"
import ForgotPassword  from "../Pages/ForgetPassword.jsx"
import ProtectedRoute from "../components/ProtectedRoute.jsx"
import PlantDetails from '../Pages/PlantDetails.jsx';
import MyProfile from '../Pages/MyProfile.jsx';
import AllPlants from '../Pages/AllPlants.jsx';
const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    errorElement: <ErrorPage/>,
    children: [
      {
        path: '/',
        element: <Home/>,
      },
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/signup',
        element: <Signup/>,
      },
      {
        path: '/forgot-password',
        element: <ForgotPassword></ForgotPassword>,
      },
      {
        path: '/plant/:plantId',
        element: (
          <ProtectedRoute>
            <PlantDetails />
          </ProtectedRoute>
        ),
        
        loader: ({ params }) =>
          fetch(`/plants.json`)
            .then((res) => res.json())
            .then((data) =>
              data.find((plant) => plant.plantId == params.plantId)
            ),
      },
      {
        path: '/my-profile',
        element: (
          <ProtectedRoute>
            <MyProfile />
          </ProtectedRoute>
        ),
      },
      {
        path:"/plants",
        loader:()=>fetch('/plants.json'),
        element:<AllPlants/>
      }
    ],
  },
]);

export default router;