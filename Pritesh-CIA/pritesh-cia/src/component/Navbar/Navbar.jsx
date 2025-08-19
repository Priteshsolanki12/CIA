import Link from "next/link"

function Navbar() {
  return (
    <div >
        <Link style={{marginLeft:"50px"}} href={"/Dashbord"}>Dashbord</Link>
        <Link style={{marginLeft:"50px"}} href={"/"}>Home</Link>
    </div>
  )
}

export default Navbar