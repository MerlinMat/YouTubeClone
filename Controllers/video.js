import Video from "../Models/video.js";

const uploadVideo = async (req, res) => {
  try {
    const {
      title,
      description,
      videoLink,
      like,
      dislike,
      videoType,
      thumbnail,
    } = req.body;
    console.log(req.body);

    const videoUpload = new Video({
      user: req.user._id,
      title,
      description,
      videoLink,
      like,
      dislike,
      videoType,
      thumbnail,
    });
    await videoUpload.save();

    res.status(201).json({ success: "true", videoUpload });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Server error" });
  }
};

const getAllVideo = async (req, res) => {
  try {
    const videos = await Video.find().populate(
      "user",
      "channelName profilePic  userName createdAt"
    );
    res.status(201).json({ success: "true", videos: videos });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

const getVideoById = async (req, res) => {
  try {
    let { id } = req.params;
    const video = await Video.findById(id).populate(
      "user",
      "channelName profilePic userName createdAt"
    );
    res.status(201).json({ success: "true", video: video });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

const getAllVideoByUserID = async (req, res) => {
  try {
    let { userId } = req.params;
    const video = await Video.find({ user: userId }).populate(
      "user",
      "channelName profilePic userName createdAt about"
    );
    res.status(201).json({ success: "true", video: video });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export default { uploadVideo, getAllVideo, getVideoById, getAllVideoByUserID };
