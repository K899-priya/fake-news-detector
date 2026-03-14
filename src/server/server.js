import express, { json } from "express"
import cors from "cors"

const app = express()

app.use(cors())
app.use(json())

app.post("/analyze",(req,res)=>{

const text = req.body.text

if(text.includes("shocking") || text.includes("100% cure")){
return res.json({
result:"⚠️ This news may be misleading."
})
}

res.json({
result:"✅ News appears reliable."
})

})

app.listen(5000,()=>{
console.log("Server running")
})