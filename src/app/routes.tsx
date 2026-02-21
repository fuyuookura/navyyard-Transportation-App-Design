import { createBrowserRouter } from "react-router";
import Layout from "./Layout";
import { Onboarding } from "./screens/Onboarding";
import { WorkerHome } from "./screens/WorkerHome";
import { VisitorHome } from "./screens/VisitorHome";
import { EventHome } from "./screens/EventHome";
import { StopDetail } from "./screens/StopDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Onboarding },
      { path: "worker", Component: WorkerHome },
      { path: "visitor", Component: VisitorHome },
      { path: "event", Component: EventHome },
      { path: "stop/:id", Component: StopDetail },
    ],
  },
]);
