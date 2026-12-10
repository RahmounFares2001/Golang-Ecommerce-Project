"use client";

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';

// icons
import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('');

  const searchParams = useSearchParams();
  const { replace } = useRouter();
  const pathname = usePathname();

  const onSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);

    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set('q', value);
    } else {
      params.delete('q');
    }

    replace(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex items-center bg-gray-100 px-3 py-1 rounded-md shadow-sm shadow-gray-500">
      <input
        type="text"
        value={searchQuery}
        onChange={onSearch}
        className="outline-none bg-gray-100 flex-grow"
        placeholder="Search"
      />
      <FaSearch className="text-xl text-gray-500" />
    </div>
  );
}