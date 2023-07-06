import Navigation from "../shared/nav/Navigation_v2"
import GlobeTitle from "./GlobeTitle"
import styles from "./GlobeBanner.module.scss"


const titles = [
  "Pioneering Aviation Technology of the Future",
  "SkyIT provides Reliable, Innovating, and Technological services to help the aviation fleet industry overcome modern challenges.",
  "Reliable.",
  "Technological.",
  "Innovative."
]

const Globe = () => {
    return(<>
      <div className={styles['globe-cover']}>
        <div className={styles['HomePage-Nav-Div']}>
            <Navigation />
        </div>
      <GlobeTitle title={titles[0]} text={titles[1]} promise1={titles[2]} promise2={titles[3]} promise3={titles[4]}/>
      </div>
    </>)
}

export default Globe;