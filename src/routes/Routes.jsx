import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import HomePage from "../Pages/homepage/HomePage";
import Books from "../Pages/books/Books";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import BookDetails from "../Pages/bookDetails/BookDetails";

export const router = createBrowserRouter([
  {
    path:"/",
    element: <MainLayout/>,
    children:[
      {index: true, element: <HomePage/>},
      {
        path:"/books",
        element: <Books/>
      },
      {
        path:"/bookDetails/:bookId",
        Component: BookDetails,
        loader:()=> fetch('/booksData.json')
      }

      
    ],
    errorElement: <ErrorPage/>
  },
 
]);