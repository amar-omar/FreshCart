"use client";
import CartContextProvider from "../Context/CartContext";
import CategorySlider from "./components/CategorySlider/page";
import MainSlider from "./components/mainSlider/page";
import RecentProduct from "./components/RecentProducts/page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import toast, { Toaster } from 'react-hot-toast';

export default function Home() {
  let query = new QueryClient();
  return (
    <>
      <QueryClientProvider client={query}>
        <CartContextProvider>
          <MainSlider />
          <CategorySlider />
          <RecentProduct />
          <ReactQueryDevtools initialIsOpen="false"/>
          <Toaster />
        </CartContextProvider>
      </QueryClientProvider>
    </>
  );
}
