import Navigation from "../shared/nav/Navigation_v2"
import GlobeTitle from "./GlobeTitle"
import styles from "./GlobeBanner.module.scss"

const Globe = () => {
    return(<>
      <div className={styles['globe-cover']}>
      <Navigation/>
      </div>
    </>)
}

export default Globe;