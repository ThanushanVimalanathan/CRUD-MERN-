import User from "../model/usermodel.js"
export const create = async(req,res)=>{
    try {
        const userData = new User(req.body);
        const {email}=userData;
        const userExist = await User.findOne({email});
        
        if(userExist){
            return res.status(400).json({message:"User already exist"});
        }
        const savedUser = await userData.save();
        res.status(200).json(savedUser);


    } catch (error) {
        res.status(500).json({error:"Internal server Error"});
    }
};


export const fetch = async (req,res)=>{
    try {
       return res.json("hello world");
    } catch (error) {
        res.status(500).json({error:"Internal Server error"});
    }
};