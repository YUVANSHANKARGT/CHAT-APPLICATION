const User = require('../models/User');

const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    // Find all users except the logged-in user
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.error("Error in getUsersForSidebar: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { username, about, profilePic } = req.body;
    const userId = req.user._id;

    // Check if new username conflicts with another user
    if (username) {
        const existingUser = await User.findOne({ username });
        if (existingUser && existingUser._id.toString() !== userId.toString()) {
            return res.status(400).json({ error: "Username already taken." });
        }
    }

    const updatedUser = await User.findByIdAndUpdate(
        userId,
        { 
            ...(username && { username }), 
            ...(about && { about }), 
            ...(profilePic && { profilePic }) 
        },
        { new: true }
    ).select("-password");

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in updateProfile: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

module.exports = { getUsersForSidebar, updateProfile };
