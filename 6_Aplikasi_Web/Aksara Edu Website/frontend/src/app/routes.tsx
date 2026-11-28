import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Classification } from "./pages/Classification";
import { Transliteration } from "./pages/Transliteration";
import { Quiz } from "./pages/Quiz";
import { Flashcard } from "./pages/Flashcard";
import { Audio } from "./pages/Audio";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "klasifikasi", Component: Classification },
      { path: "transliterasi", Component: Transliteration },
      { path: "quiz", Component: Quiz },
      { path: "flashcard", Component: Flashcard },
      { path: "audio", Component: Audio },
      { path: "*", Component: NotFound },
    ],
  },
]);
