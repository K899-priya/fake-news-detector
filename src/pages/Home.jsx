import { useState } from "react"
import axios from "axios"

export default function Home(){

const [text,setText] = useState("")
const [result,setResult] = useState("")

async function analyzeNews(){

const res = await axios.post(
"http://localhost:5000/analyze",
{ text }
)

setResult(res.data.result)

}

return(

<div className="min-h-screen bg-black text-white flex flex-col items-center p-10">

<h1 className="text-4xl mb-6">
Fake News Detector
</h1>

<textarea
className="w-full max-w-2xl h-40 text-black p-4"
placeholder="Paste news article..."
onChange={(e)=>setText(e.target.value)}
/>

<button
onClick={analyzeNews}
className="bg-blue-500 px-6 py-2 mt-4"
>
Analyze
</button>

<p className="mt-6 text-lg">
{result}
</p>

</div>

)

}