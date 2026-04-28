import styles from './about.module.css'

const About = () => {
    return (
        <>
            <div className={styles.aboutPage}>
                <h1 className={styles.title}>ABOUT</h1>
                <div className={styles.aboutWrapper}>
                <p >
                    The website is about different types of aircraft, mainly commercial airplanes and business jets.
                </p>
                <p>
                    Visitors can look through aircraft from companies and aircraft families such as Boeing, Airbus, Global, and Challenger. Each aircraft card includes an image, a short description, and information about passenger capacity.
                    I also added different pages and subroutes.
                </p>
                <p>
                    For example, the commercial page can show all aircraft, but the Boeing and Airbus subpages can show only aircraft from that category.
                    My goal was to keep the design simple, clear, and easy to use.
                </p>
                </div>
            </div>
        </>
    )
}

export default About