
import styles from "./GlobeBanner.module.scss"
import { Card } from "react-bootstrap"
import { FC } from "react"


interface Props {
    title?: any;
    text?: any;
    promise1?: any;
    promise2?: any;
    promise3?: any;
  }


const GlobeTitle: FC<Props> = ({title, text, promise1, promise2, promise3}) => {
    return(<>
        <Card className={styles['globe-card']}>
            <div className={styles['homepage-title']} >
                {title}
            </div>

            <div className={styles['title-desc']}>
                {text}
            </div>

            <div className={styles['promises-container']} style={{padding: '5rem'}}>
                <div className={styles['promise-content']}>
                    <span>{promise1}</span>
                    <span className={styles['promise-content-2']}>{promise2}</span>
                    <span>{promise3}</span>
                </div>
            </div>
        </Card>
    </>)
}

export default GlobeTitle