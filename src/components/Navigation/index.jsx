import styles from './navigation.module.css'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Navigation = ({menuOpen}) => {
    const [showSubmenu, setShowSubmenu] = useState(false)

    const submenuClick = () => {
        setShowSubmenu(!showSubmenu)
    }

    const closeSubmenu = () => {
        setShowSubmenu(false)
    }

    return (
        <>               
            <div className={`${styles.navigation} ${menuOpen ? styles.show : ''}`}>
                <NavLink className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem} onClick={closeSubmenu} to="/">HOME</NavLink>
                <NavLink className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem} onClick={closeSubmenu} to="/about">ABOUT</NavLink>
                <NavLink className={({ isActive }) => isActive ? `${styles.navItem} ${styles.active}` : styles.navItem} onClick={closeSubmenu} to="/business">BUSINESS</NavLink>

                <div className={styles.submenuTrigger} >
                    <NavLink className={({ isActive }) => isActive 
                            ? `${styles.navItem} ${styles.active}` : styles.navItem}
                            to="/commercial" onClick={submenuClick}>COMMERCIAL
                    </NavLink>

                    {showSubmenu && (
                        <div className={styles.submenu}>
                            <NavLink className={({ isActive }) => isActive 
                                ? `${styles.navItem} ${styles.active}` : styles.navItem} 
                                to="/commercial/boeing">BOEING
                            </NavLink>

                            <NavLink className={({ isActive }) => isActive 
                                ? `${styles.navItem} ${styles.active}` : styles.navItem} 
                                to="/commercial/airbus">AIRBUS
                            </NavLink>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Navigation