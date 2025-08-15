import React, { useState, useEffect } from "react";
import SideNavbar from "../../components/SideNavbar";
import { IoIosPlay } from "react-icons/io";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function Profile({ Sidebar }) {
  const { id } = useParams();
  const [data, setData] = useState([]);
  const [user, setUser] = useState(null);
  const fetchProfileData = async () => {
    axios
      .get(`http://localhost:4000/api/${id}/channel`)
      .then((response) => {
        console.log(response);
        setData(response.data.video);
        setUser(response.data.video[0]?.user);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    fetchProfileData();
  }, []);

  return (
    <div className="flex w-full pt-2.5 pr-3.5 pb-0 pl-3.5 box-border">
      <SideNavbar Sidebar={Sidebar} />

      <div className="flex flex-col overflow-x-hidden flex-1 ml-72 mt-14 justify-center items-center">
        {/* Profile top section */}
        <div className="w-full flex pt-0 pr-0 pb-5 pl-0">
          <div className="w-32 h-32">
            <img
              className="w-full h-full rounded-full object-cover"
              src={user?.profilePic}
              alt=""
            />
          </div>
          {/* Right section of profile */}
          <div className="flex flex-col gap-2 py-0 px-2.5 w-5/6">
            <div className="text-4xl font-semibold">{user?.channelName}</div>
            <div className="text-base text-gray-500">
              {user?.userName} - {data.length} videos
            </div>
            <div className="text-base text-gray-500">{user?.about}</div>
          </div>
        </div>

        {/* Profile bottom section */}
        <div className="w-full">
          <div className="text-2xl pb-2.5 font-medium flex items-center border-b border-b-solid border-b-gray-500">
            Videos &nbsp; <IoIosPlay />
          </div>
          {/* bottom videos */}
          <div className="flex gap-2.5 h-screen flex-wrap mt-5">
            {data.map((item, key) => {
              return (
                <Link to={`/watch/${item._id}`} className="w-52 cursor-pointer">
                  <div className="w-full h-36">
                    <img
                      className="w-full h-full"
                      src={item?.thumbnail}
                      alt=""
                    />
                  </div>
                  <div className="flex flex-col w-full">
                    <div className="w-full text-base font-semibold">
                      {item?.title}
                    </div>
                    <div className="text-sm text-gray-500">
                      Create at {item?.createdAt.slice(0, 10)}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
