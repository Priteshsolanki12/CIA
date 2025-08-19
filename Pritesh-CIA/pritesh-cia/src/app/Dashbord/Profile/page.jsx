import Navbar from "@/component/Navbar/Navbar";
import styles from "../../page.module.css";

function page() {
  return (
    <div className={styles.page}>
        <Navbar/>
        Profile Page
    </div>
  )
}

export default page