import styles from "./page.module.css"

export default function Page() {
  return(
         <section>
            <h2 className={styles.title}>Welcome</h2>
            <p className={styles.text}>Your health starts here.</p>
         </section>
  )
}