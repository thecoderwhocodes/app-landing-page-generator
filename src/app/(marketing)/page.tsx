import styles from "@/styles/Home.module.css";
import Link from "next/link";
import { IoCreate, IoCloudUpload } from "react-icons/io5";
import { IoIosAddCircle } from "react-icons/io";

export default function Home() {
  return (
    <div className="pageContainer">
      <section className={styles.hero}>
        <h1>Build beautiful app landing pages in <br />minutes – no code needed</h1>
        <h2>Create high-converting pages for your iOS, Android or SaaS app</h2>
        <div className={styles.heroCTA}>
          <Link href={"/"} className={styles.getStartedBtn}>Start for free</Link>
          <Link href={"/"} className={styles.viewExampleBtn}>View example →</Link>
        </div>
      </section>
      <section className={styles.howitworks}>
        <h1>How it works</h1>
        <div className={styles.hiwContainer}>
          <div className={styles.hiwElement}>
            <div className={styles.hiwElementIcon}><IoCreate /></div>
            <div className={styles.hiwElementText}>1. Create App</div>
          </div>
          <div className={styles.hiwLine}></div>
          <div className={styles.hiwElement}>
            <div className={styles.hiwElementIcon}><IoIosAddCircle /></div>
            <div className={styles.hiwElementText}>2. Add Content</div>
          </div>
          <div className={styles.hiwLine}></div>
          <div className={styles.hiwElement}>
            <div className={styles.hiwElementIcon}><IoCloudUpload /></div>
            <div className={styles.hiwElementText}>3. Publish</div>
          </div>
        </div>
      </section>
      <section className={styles.pricing}>
        <h1>Pricing</h1>
        <div className={styles.pricingContainer}>
          <div className={styles.pricingElement}>
            div
          </div>
        </div>
      </section>
    </div>
  );
}
