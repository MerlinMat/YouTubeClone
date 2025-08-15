import React, { useState, useEffect } from "react";
import { FaYoutube } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function VideoUpload() {
  const [inputField, setInputField] = useState({
    title: "",
    description: "",
    videoLink: "",
    thumbnail: "",
    videoType: "",
  });
  const navigate = useNavigate();
  const handleOnChangeInput = (event, name) => {
    setInputField({
      ...inputField,
      [name]: event.target.value,
    });
  };
  const uploadImage = async (e, type) => {
    console.log("loading");
    const files = e.target.files;
    const data = new FormData();
    data.append("file", files[0]);
    //  youtube-clone
    data.append("upload_preset", "youtube-clone");
    try {
      // cloudName="dv9do2w7g";
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/dv9do2w7g/${type}/upload`,
        data
      );
      const url = response.data.url;
      let val = type === "image" ? "thumbnail" : "videoLink";

      setInputField({
        ...inputField,
        [val]: url,
      });
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    let isLogin = localStorage.getItem("userId");
    if (isLogin === null) {
      navigate("/");
    }
  }, []);

  useEffect(() => {
    console.log("Updated inputField:", inputField);
  }, [inputField]);

  const handleSubmitFunc = async () => {
    await axios
      .post("http://localhost:4000/api/video", inputField, {
        withCredentials: true,
      })
      .then((res) => {
        console.log(res);
        navigate("/");
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="pt-14 w-full flex flex-col items-center h-[92vh] font-oswald font-optical-sizing: auto font-normal not-italic bg-black">
      {/* uploadbox */}
      <div className="w-1/2 rounded mt-5 shadow-[0.5px_0.5px_8px_rgba(255,255,255,1)] p-6">
        <div className="flex w-full justify-center items-center text-2xl text-white">
          <FaYoutube className="text-red-500 text-[54px]" />
          Upload Video
        </div>
        {/* upload form */}
        <div className="flex flex-col gap-8 items-center pt-7">
          <input
            type="text"
            onChange={(e) => {
              handleOnChangeInput(e, "title");
            }}
            value={inputField.title}
            placeholder="Title of the Video"
            className="w-[70%] h-11 py-0 px-5 text-base text-white box-border bg-gray-700 border-0 rounded"
          />
          <input
            type="text"
            onChange={(e) => {
              handleOnChangeInput(e, "description");
            }}
            value={inputField.description}
            placeholder="Description"
            className="w-[70%] h-11 py-0 px-5 text-base text-white box-border bg-gray-700 border-0 rounded"
          />
          <input
            type="text"
            onChange={(e) => {
              handleOnChangeInput(e, "videoType");
            }}
            value={inputField.videoType}
            placeholder="Category"
            className="w-[70%] h-11 py-0 px-5 text-base text-white box-border bg-gray-700 border-0 rounded"
          />
          <div className="text-white">
            Thumbnail{" "}
            <input
              className="file:bg-white text-black file:w-30"
              type="file"
              onChange={(e) => uploadImage(e, "image")}
              accept="image/*"
            />
          </div>
          <div className="text-white ">
            Video{" "}
            <input
              className="file:bg-white text-black file:w-30"
              type="file"
              onChange={(e) => uploadImage(e, "video")}
              accept="video/mp4,video/webm,video/*"
            />
          </div>
        </div>
        <div className="flex gap-8 justify-center mt-8 ">
          <div
            onClick={handleSubmitFunc}
            className="text-white py-2.5 px-5 border border-solid font-medium text-lg rounded cursor-pointer no-underline hover:bg-white hover:text-black"
          >
            Upload
          </div>
          <Link
            to={"/"}
            className="text-white py-2.5 px-5 border border-solid font-medium text-lg rounded cursor-pointer no-underline hover:bg-white hover:text-black"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
