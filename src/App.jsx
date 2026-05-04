import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './projects/Layout'; 
import Home from './projects/Home';
import Izumrud from './projects/Izumrud'; 
import Club from './projects/Club'; 
import Usadbi from './projects/Usadbi'; 
import Hill from './projects/Hill'; 
import Konstantinovka from './projects/Konstantinovka'; 
import Townhouses from './projects/Townhouses'; 
import Floor from './projects/Floor'; 
import Floors from './projects/Floors'; 
import All from './projects/All'; 
import News from './projects/News'; 
import Media from './projects/Media'; 
import Team from './projects/Team'; 
import Contacts from './projects/Contacts'; 
import Mortgage from './projects/Mortgage'; 
import Info from './projects/Info'; 

export default function App() {
  const route = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: "home", 
          element: <Home />
        },
        {
          path: "izumrud",
          element: <Izumrud />
        },
        {
          path: "club",
          element: <Club />
        },
        {
          path: "usadbi",
          element: <Usadbi/>
        },
        {
          path: "hill",
          element: <Hill/>
        },
        {
          path: "konstantinovka",
          element: <Konstantinovka/>
        },
        {
          path: "townhouses",
          element: <Townhouses/>
        },
        {
          path: "floor",
          element: <Floor/>
        },
        {
          path: "floors",
          element: <Floors/>
        },
        {
          path: "all",
          element: <All/>
        },
        {
          path: "news",
          element: <News/>
        },
        {
          path: "media",
          element: <Media/>
        },
        {
          path: "team",
          element: <Team/>
        },
        {
          path: "contacts",
          element: <Contacts/>
        },
        {
          path: "mortgage",
          element: <Mortgage/>
        },
        {
          path: "info/:id",
          element: <Info/>
        },
      ]
    }
  ]);
    
  return <RouterProvider router={route} />;
}