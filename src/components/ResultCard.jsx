export default function ResultCard({result}){

if(!result) return null

return(

<div className="bg-gray-900 p-6 rounded-lg mt-6">

<h2 className="text-xl mb-3">
Analysis Result
</h2>

<p className="text-lg">
{result}
</p>

</div>

)

}