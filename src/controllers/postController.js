const asyncHandler = require("express-async-handler")
const Post = require("../models/Post");

// create a post 
const createPost = asyncHandler(async(req,res)=>{
    // get data
    const{title,content,category,tags} = req.body;

    // create post
    const post = await Post.create({
        title,
        content,
        category,
        tags,
        author:req.user._id
    });

    res.status(202).json({
        success:true,
        message:"Post created successfully",
        post
    });
});


/*..................................
get all post 
....................................
*/
const getAllPosts = asyncHandler(async(req,res)=>{

    // get post limit 1 t0 10
    const page = parseInt(req.query.page) || 1;

    const limit = parseInt(req.query.limit) || 10;

    const search = req.query.search || "";

    const category = req.query.category || "";

    const tag = req.query.tag || "";

    const sort = req.query.sort || "latest";

    const skip = (page - 1) * limit;

    const totalPosts = await Post.countDocuments();

    const totalPages = Math.ceil(totalPosts / limit);


    // Build Filter
    const filter = {}

    // search
    if (search) {

        filter.$or = [
            {
                title: {
                    $regex: search,
                    $options: "i"
                }
            },
            {
                content: {
                    $regex: search,
                    $options: "i"
                }
            }
        ];

    }

    // Category Filter
    if (category) {

        filter.category = category;

    }


    // Total Pages
    const totalPages =
        Math.ceil(totalPosts / limit);

    // Tags 

    if(tag){
        filter.tags = tag
    }

    // Sort
    let sortOption;

    if (sort === "oldest") {

        sortOption = {
            createdAt: 1
        };

    } else {

        sortOption = {
            createdAt: -1
        };

    }


    // Get post
    const posts = await Post.find()
    .populate("author","name email")
    .sort(sortOption)
    .skip(skip)
    .limit(limit)

    res.status(200).json({
        success:true,
        page,
        limit,
        search,
        category,
        sort,
        totalPosts,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
        count:posts.length,
        posts
    });
});


/*..................................
get only a single post 
....................................
*/

const getSinglePost = asyncHandler(async(req,res)=>{

    // Invalid ObjectId Handle
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {

        res.status(400);

        throw new Error("Invalid Post ID");

    }

    const post = await Post.findById(req.params.id)
    .populate("author","name email")

    if(!post){
        return res.status(404);
        throw new Error("Post not found")
    }

    res.status(202).json({
        success:true,
        post
    });
});



/*......................................
Update post 
......................................
*/

const updatePost = asyncHandler(async(req,res)=>{

    const {title,content,category,tags} = req.body;

    // ownerMiddleWare ekhane pass korachi
    const post = req.post;

    post.title = title || post.title;
    post.content = content || post.content;
    post.category = category || post.category;

    if(tags){
        post.tags = tags
    };

    const updatePost = await post.save()

    res.status(200).json({
        success:true,
        message:"post upload successfully",
        post:uploadPost
    });
    
});


/*......................................
 delete post
......................................
*/

const deletePost = asyncHandler(async(req,res)=>{

    // ownerMiddleWare ekhane pass korachi
    // আমরা Database থেকে Post বের করেছি।
    const post = req.post;

    await post.deleteOne();

    res.status(200).json({
        success:true,
        message:"Post Deleted Successfully"
    });
});

module.exports = {createPost,getAllPosts,getSinglePost,deletePost}