import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./pages/Home.jsx";
import InterviewTips from "./pages/InterviewTips.jsx";
import RefundPolicy from "./pages/RefundPolicy.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import Terms from "./pages/Terms.jsx";
import Pricing from "./pages/Pricing.jsx";
import ChooseRole from "./pages/ChooseRole.jsx";
import FAQPage from "./pages/FAQPage.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "interview-tips",
        element: <InterviewTips />,
      },
      {
        path: "refund-policy",
        element: <RefundPolicy />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "privacy-policy",
        element: <PrivacyPolicy />,
      },
      {
        path: "terms",
        element: <Terms />,
      },
      {
        path: "pricing",
        element: <Pricing />,
      },
      {
        path: "choose-role",
        element: <ChooseRole />,
      },
      {
        path: "faq",
        element: <FAQPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
