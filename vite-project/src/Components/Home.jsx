import React from "react";
import SideNavbar from "./SideNavbar";
import HomePage from "./HomePage";

export default function Home({ Sidebar, searchQuery }) {
  return (
    <div className="flex w-full pt-[10px] pr-[13px] pb-0 pl-0 box-border">
      <SideNavbar Sidebar={Sidebar} />
      <HomePage Sidebar={Sidebar} searchQuery={searchQuery} />
    </div>
  );
}
