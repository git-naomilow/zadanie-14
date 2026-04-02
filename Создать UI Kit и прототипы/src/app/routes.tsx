import { createBrowserRouter, Navigate } from 'react-router';
import Layout from './components/Layout';
import UIKitPage from './components/UIKitPage';
import WireframesPage from './components/WireframesPage';
import PrototypePage from './components/PrototypePage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, element: <Navigate to="/prototype" replace /> },
      { path: 'ui-kit', Component: UIKitPage },
      { path: 'wireframes', Component: WireframesPage },
      { path: 'prototype', Component: PrototypePage },
    ],
  },
]);
