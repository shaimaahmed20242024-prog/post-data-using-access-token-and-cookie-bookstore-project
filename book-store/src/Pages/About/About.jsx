
import styles from "./About.module.css"
import Features from '../../components/Features/Features'
import Mission from '../../components/Mission/Mission'

function About() {
  return (
    <><div className={styles.HeroSection}>
      <h1>About Bookshop</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.
      </p>
    </div>
    <Mission/>
    <Features/>
    </>

  )
}
export default About
