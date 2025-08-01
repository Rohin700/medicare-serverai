/*
    My personal Gemini API key : AIzaSyCt70Q3zgxF-jE9jpJ-tKOZ9L4N6NeCoas
    Do Not share it with anyone
*/ 
var path = require("path");
var cloudinary = require("cloudinary").v2;
var recipientDetailsCollectionObjref = require("../models/recipientModel")


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key : process.env.CLOUDINARY_API_KEY,
    api_secret : process.env.CLOUDINARY_API_SECRET,
})

const { GoogleGenerativeAI } = require(process.env.GOOGLE_GENAI_REQUIRE);
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENAI);
const model = genAI.getGenerativeModel({ model: process.env.GOOGLE_GENAI_MODEL });


//======================//================== Recipient's Details Form ======================//==================//
async function dosavedetails(req,resp){
    var recipientDetailsCollectionObjrefObj = new recipientDetailsCollectionObjref(req.body);
    recipientDetailsCollectionObjrefObj.save().then((docu)=>{
        resp.json({status:true , msg : "Record saved successfully" , obj : docu});
    }).catch((err)=>{
        resp.json({status : false , msg : err.message});
    })
}

async function doupdatedetails(req,resp){
    isExisting = await recipientDetailsCollectionObjref.findOne({email : req.body.email});
    if(!isExisting){
        resp.json({status: false, msg: "Recipient record not found for this email"});
        return;
    }

    recipientDetailsCollectionObjref.updateOne({email : req.body.email} , {$set : req.body})
    .then((docu)=>{
        resp.json({status:true , msg : "Record updated successfully" , obj : docu});
    }).catch((err)=>{
        resp.json({status:true , msg : err.message});
    })
}

async function doFetchDataReceip(req,resp){
    try{
        const docu = await recipientDetailsCollectionObjref.findOne({email : req.body.email});
        if(!docu){
            resp.json({status : false , msg : "You have not saved your pfofile yet"});
            return;
        }

        return resp.json({status : true , msg:"Fetched the entire recipients data", obj : docu});
    } catch (err) {
        return resp.json({status:false , msg : err.msg});
    }
}


//Generative AI se read krwakr we are sending the read data from the cludinary image to the frontend
async function aladdinKaChirag(imgurl){
const myprompt = process.env.PROMPT_FRONT;
    const imageResp = await fetch(imgurl)
        .then((response) => response.arrayBuffer());

    const result = await model.generateContent([{
            inlineData: {
                data: Buffer.from(imageResp).toString("base64"),
                mimeType: "image/jpeg",
            },
        },
        myprompt,
    ]);
    console.log(result.response.text())
            
            const cleaned = result.response.text().replace(/```json|```/g, '').trim();//this is regexp expression
            console.log(cleaned)
            const jsonData = JSON.parse(cleaned);
            console.log(jsonData);

    return jsonData;
}

async function aladdinKaChirag2(imgurl){
const myprompt = process.env.PROMPT_BACK
    const imageResp = await fetch(imgurl)
        .then((response) => response.arrayBuffer());

    const result = await model.generateContent([{
            inlineData: {
                data: Buffer.from(imageResp).toString("base64"),
                mimeType: "image/jpeg",
            },
        },
        myprompt,
    ]);
    console.log(result.response.text())
            
            const cleaned = result.response.text().replace(/```json|```/g, '').trim();//this is regexp expression
            console.log(cleaned)
            const jsonData = JSON.parse(cleaned);
            console.log(jsonData);

    return jsonData;
}


async function picReader(req,resp){
    if(req.body.type == "front"){
        if(req.files){

            let path1 = path.join(__dirname , ".." , "uploads" , req.files.aadharpic.name);
            await req.files.aadharpic.mv(path1);

            try{
                await cloudinary.uploader.upload(path1).then(async function (picUrlResult){
                    let jsonData = await aladdinKaChirag(picUrlResult.url);

                    jsonData.aadharfrontpicpath = picUrlResult.url;

                    resp.send(jsonData)
            });
            }catch(err){
            resp.send(err.message);
            }
        }
    }else{//forbackside of aadhar card

        let path1 = path.join(__dirname , ".." , "uploads" , req.files.aadharpic.name);
            await req.files.aadharpic.mv(path1);
            try{
                await cloudinary.uploader.upload(path1).then(async function(picUrlResult) {
                    let jsonData = await aladdinKaChirag2(picUrlResult.url);

                    jsonData.aadharbackpicpath = picUrlResult.url;

                    resp.send(jsonData);
                })
            }catch(err){
                resp.send(err.message);
            }
    }
}

module.exports={dosavedetails, doupdatedetails, doFetchDataReceip ,picReader};