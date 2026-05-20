import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Explore } from "./components/Explore";
import { PlaceDetails } from "./components/PlaceDetails";
import { ReviewExperience } from "./components/ReviewExperience";
import { Profile } from "./components/Profile";
import { AddReview } from "./components/AddReview";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "explore", Component: Explore },
      { path: "place/:id", Component: PlaceDetails },
      { path: "review/:id", Component: ReviewExperience },
      { path: "profile", Component: Profile },
      { path: "add-review", Component: AddReview }
    ],
  },
]);
