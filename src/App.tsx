import { createBrowserRouter, RouterProvider } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import MoviePage from "./pages/MoviesPage";
import TvShowsPage from "./pages/TvShowsPage";
import TopRatedPage from "./pages/TopRatedPage";
import UpcomingPage from "./pages/UpcomingPage";
import MovieDetailsPage from "./pages/MovieDetailsPage";
import TvDetailsPage from "./pages/TvDetailsPage";
import WatchlistPage from "./pages/WatchlistPage";
import DiscoverPage from "./pages/DiscoverPage";
import PlaylistsPage from "./pages/PlaylistsPage";
import ToastContainer from "./components/ToastContainer";

const client = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navbar />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/movies",
        element: <MoviePage />,
      },
      {
        path: "/movies/:id",
        element: <MovieDetailsPage />,
      },
      {
        path: "/tv-shows",
        element: <TvShowsPage />,
      },
      {
        path: "/tv-shows/:id",
        element: <TvDetailsPage />,
      },
      {
        path: "/discover",
        element: <DiscoverPage />,
      },
      {
        path: "/trending",
        element: <MoviePage />,
      },
      {
        path: "/top-rated",
        element: <TopRatedPage />,
      },
      {
        path: "/upcoming",
        element: <UpcomingPage />,
      },
      {
        path: "/watchlist",
        element: <WatchlistPage />,
      },
      {
        path: "/playlists",
        element: <PlaylistsPage />,
      },
    ],
  },
]);

function App() {
  return (
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
      <ToastContainer />
    </QueryClientProvider>
  );
}

export default App;
