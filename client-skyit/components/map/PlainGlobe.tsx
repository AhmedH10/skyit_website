import Navigation from "../shared/nav/Navigation_v2"
import styles from "./GlobeBanner.module.scss"
const Globe = () => {
    return(<>
    <div className={styles['globe-cover']}>
        <div className='HomePage-Nav-Div'>
          <Navigation />
        </div>
        <div className='home-pioneering-container'>
        <span className='home-pioneering'>Pioneering Aviation Technology of the Future</span>
        <span className='home-pioneering-description'>SkyIT is a Tech company that provides Reliable, Innovating, and Technological services to help the aviation fleet industry overcome modern challenges.</span>
        </div>

        <div className='promise-container'>
          {/* <span className='promise-title'>{returnPromisesTitle()}</span> */}
          <div className='promise-content'>
            <span className='promise-content1'>Reliable.</span>
            <span className='promise-content2'>Technological.</span>
            <span className='promise-content3'>Innovating.</span>
          </div>
          {/* <button className='promise-button'>Learn More</button> */}
        </div>
    </div>
    </>)
}

export default Globe;