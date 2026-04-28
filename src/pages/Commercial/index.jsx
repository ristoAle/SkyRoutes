import styles from './commercial.module.css'
import { commercialCards, getAirplaneByCategory } from '../../data/data'
import Card from '../../components/Card'
import { useParams } from 'react-router-dom'

const Commercial = () => {
    const { category } = useParams()

    const filteredAircraft = category
    ? getAirplaneByCategory(category)
    : commercialCards


    return (
        <>  
            <div className={styles.commercialPage}>
                <h1 className={styles.title}>{category ? category.toUpperCase() : "COMMERCIAL"}</h1>
                <div className={styles.cardInfo}>
                    {filteredAircraft.map((card, index) => 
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

export default Commercial