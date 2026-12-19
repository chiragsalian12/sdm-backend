import student from "../models/student.js";
import products from "../models/products.js";

export const addProduct=async(req,res)=>{
    try{
        const {pname,pprice,pimage}=req.body;
        const newProducts=await products.create({
            pname:pname,
            pprice:pprice,
            pimage:pimage
        })
        res.json({
            mesage:"data added",
            success:true
        })
    }catch(error){
        res.json({
            message:"data added",
            success:false
        })
    }
}
export const getproduct=async(req,res)=>{
    try{
        const product = await products.find()
        res.json({
            message:"data retrived",
            success:true,
            data:product
        })
    }catch(error){
         res.json({
            message:"failed to retrived",
            success:false
        })

    }
}
export const getSingleItem=async(req,res)=>{
    try{
        const prodId=req.params.id;
        const prodData=await products.findById(prodId)
        res.json({
            message:"i got data",
            success:true,
            data:prodData
        })
    }catch(error){
        res.json({
            message:"i didnt got data",
            success:false
        })
    
    }
}

//delete
export const  deleteProduct=async(req,res)=>{
    try{
        const prodId=req.params.pid;
        const delProd = await products.findByIdAndDelete(prodId)
        res.json({
            message:"data deleted",
            success:true,
            data:delProd
        })
    }catch(error){
         res.json({
            message:"failed to delete data",
            success:false
        })
    }
    }
    //update
    export const  updateProduct=async(req,res)=>{
        try{
const prodId=req.params.prid;
const{pname,pprice,pimage} = req.body;
const upData = await products.findByIdAndUpdate(
    prodId,{pname:pname,pprice:pprice,pimage:pimage},{new:true}
)
 res.json({
            message:"data updated",
            success:true,
            data:upData
        })
        }catch(error){
            ({
            message:"data cannt updated",
            success:false
            
        })
        }
    }