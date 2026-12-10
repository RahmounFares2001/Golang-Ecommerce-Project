'use client';

import Image from "next/image";

// redux
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./globalRedux/store"
// actions
import { increment, decrement, incrementByAmount, reset } from "./globalRedux/features/counter/counterSlice";
import { useState } from "react";

// components
import Hero from "./(components)/home/Hero";
import ProductsSection from "./(components)/home/ProductsSection";
import PagesLayout from "./(components)/layouts/PagesLayout";
import { useGetUsersListQuery } from "./globalRedux/features/api/apiSlice";


export default function Home() {
  // const count = useSelector((state: RootState) => state.counter.count);
  // const dispatch = useDispatch();

  // const [incrementAmount, setIncrementAmount] = useState<number | string>(0);
  // const addValue = Number(incrementAmount) || 0;

  // const {
  //   data: users,
  //   isLoading,
  //   isSuccess,
  //   isError,
  //   error
  // } = useGetUsersListQuery({
  //   page_id: 1,
  //   page_size: 5
  // })

  // let content

  // if (isLoading) {
  //   content = <p>Loading...</p>;
  // } else if (isError) {
  //   content = <p>Error: {error?.toString()}</p>;
  // } else if (isSuccess && users) {
  //   content = (
  //     <ul>
  //       {users.map((user: any) => (
  //         <li key={user.id}>
  //           <strong>{user.username}</strong> ({user.email_address})
  //         </li>
  //       ))}
  //     </ul>
  //   );
  // }

  return (
      <PagesLayout>
        {/* <div>{content}</div> */}
        <Hero />
        <ProductsSection />
      </PagesLayout>
  );
}
