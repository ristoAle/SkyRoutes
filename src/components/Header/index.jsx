import { useState } from 'react'
import Navigation from '../Navigation'
import styles from './header.module.css'

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)

    const toggleMenu = () => {
        setMenuOpen(!menuOpen)
    }

    return (
        <>
            <div className={styles.header}>
                <div className={styles.logo}>SkyRoutes</div>
                <button className={styles.hamburger} onClick={toggleMenu}>&#9776;</button>
                <Navigation menuOpen={menuOpen}/>
            </div>

        </>
    )
}

export default Header