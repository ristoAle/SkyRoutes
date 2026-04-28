import styles from './business.module.css'
import { businessCards } from '../../data/data'
import Card from '../../components/Card'

const Business = () => {
    return (
        <>
            <div className={styles.businessPage}>
                <h1 className={styles.title}>BUSINESS JETS</h1>
                <div className={styles.cardInfo}>
                    {businessCards.map((card, index) => 
                    <div className={styles.cardWrapper} key={index}>
                        <Card
                            {...card}
                        />
                    </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Business