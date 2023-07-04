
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
            <div>
                {title}
            </div>

            <div>
                {text}
            </div>

            <div className={styles['promises-container']}>
                <p>{promise1}</p>
                <p>{promise2}</p>
                <p>{promise3}</p>
            </div>
        </Card>
    </>)
}

export default GlobeTitle