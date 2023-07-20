import Navigation from "../shared/nav/Navigation_v2"
import GlobeTitle from "./GlobeTitle"
import styles from "./GlobeBanner.module.scss"


const titles = [
  "Pioneering Aviation Management Technology of the Future",
  "Take control of your private jets, drones, and other aviation assets with state-of-the-art innovative fleet management solutions. We put you at the heart of everything we do so you can soar toward success with confidence, knowing that your fleet is taking you there.",
  "Sustainability.",
  "Futuristic.",
  "Innovative."
]

const Globe = () => {
    return(<>
      <div className={styles['globe-cover']} style={{height: '100vh'}}>
        <div className={styles['HomePage-Nav-Div']}>
            <Navigation />
        </div>
      <GlobeTitle title={titles[0]} text={titles[1]} promise1={titles[2]} promise2={titles[3]} promise3={titles[4]}/>
      </div>
    </>)
}

export default Globe;