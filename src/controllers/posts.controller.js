// Controller function for GET /api/v1/posts
const getAllPosts = (req, res) => {
  res.status(200).json({
     success: true,
    data: {
      message: "All posts fetched successfully"
    }
  });
};

const getPostById=(req,res)=>{
  const postId=req.params.id;
  res.status(200).json({
    success: true,
    data: {
      postId: postId
    }
  });
};

// Export the controller
module.exports = {
  getAllPosts,
  getPostById
};
