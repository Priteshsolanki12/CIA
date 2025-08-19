import Link from "next/link"
import Navbar from "@/component/Navbar/Navbar";
import styles from "../page.module.css";

function page() {
  return (
    <div className={styles.page}>
        <Navbar/>
        <Link href={"/Dashbord/Profile"}>Profile</Link>
        I am inside the Dashbord
    </div>
  )
}

export default page