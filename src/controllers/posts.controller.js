// Controller function for GET /api/v1/posts
const getAllPosts = (req, res) => {
  res.status(200).json({
    message: "Route handled by postController.getAllPosts"
  });
};

// Export the controller
module.exports = {
  getAllPosts
};
