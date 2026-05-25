const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const updateProfile = asyncHandler(async (req, res) => {
  const { name, profileImage, monthlyBudget } = req.body;
  const user = await User.findById(req.user._id);

  user.name = name || user.name;
  user.profileImage = profileImage ?? user.profileImage;
  user.monthlyBudget = monthlyBudget ?? user.monthlyBudget;

  const updatedUser = await user.save();
  res.json({
    user: {
      id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      profileImage: updatedUser.profileImage,
      monthlyBudget: updatedUser.monthlyBudget,
    },
  });
});

module.exports = { updateProfile };

