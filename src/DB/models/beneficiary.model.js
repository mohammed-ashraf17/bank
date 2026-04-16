import mongoose from "mongoose";

const beneficiarySchema = new mongoose.Schema({
    ownerUserId: {
        type:mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
    accountNumber: String,
    bankName: String,
    nickname: String
}, 
{
    timestamps: true ,
    strictQuery:true,
    toJSON:{virtuals:true},

});


const beneficiaryModel = mongoose.models.beneficiary || mongoose.model("beneficiary" , beneficiarySchema)
export default  beneficiaryModel