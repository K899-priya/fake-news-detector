import { Link } from "react-router-dom"

export default function Navbar(){

return(

<nav className="bg-black text-white p-4 flex justify-between">

<h1 className="text-xl font-bold">
Fake News Detector
</h1>

<div className="flex gap-6">

<Link to="/">Home</Link>
<Link to="/analyze">Analyze</Link>

</div>

</nav>

)

}