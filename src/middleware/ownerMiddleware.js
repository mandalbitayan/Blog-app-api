const Post = require("../models/Post")

const checkPostOwner = async(req,res,next)=>{
    try{
        
        // take post from database
        const post = await Post.findById(req.params.id);

        if(!post){
            return res.status(404).json({
                success:false,
                message:"Post not found"
            });
        }

        if(
            post.author.toString() !== post.user._id.toString()
        ){
            return res.status(403).json({
                success:false,
                message:"you are not allowed to modify this post"
            });
        }

        req.post = post;

        next()

    }catch(error){
        next(error)
    }
};

module.exports = {checkPostOwner}