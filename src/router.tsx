import { createBrowserRouter } from "react-router-dom";
import Home from "./pages/Home";



export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: (
      <div style={{ padding: 40 }}>
        <h1>Routing error</h1>
        <p>Check console for details</p>
      </div>
    ),
  },
]);
