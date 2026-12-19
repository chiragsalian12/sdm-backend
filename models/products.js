import mongoose from "mongoose";
const productsSchema =new mongoose.Schema({
    pname:{type:String},
    pprice:{type:Number},
    pimage:{type:String},

})
export default mongoose.model("products",productsSchema)