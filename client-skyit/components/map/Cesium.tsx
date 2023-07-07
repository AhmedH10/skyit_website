import { Viewer, Entity, PointGraphics, EntityDescription, BillboardGraphics, ShadowMap, Globe, Clock, ImageryLayer, CameraFlyHome, Camera, CameraFlyTo} from 'resium'
import { JulianDate, ClockRange, ClockStep, ImageryProvider, createWorldImagery, Ion, IonImageryProvider, createWorldTerrainAsync, Timeline, destroyObject, ClockViewModel } from 'cesium';
import { Cartesian3, createWorldTerrain, IonResource, CesiumTerrainProvider } from "cesium";
import { useEffect, useMemo, useState, useRef, SetStateAction } from 'react';
import axios from 'axios';
// import Navigation from '../shared/nav/Navigation_v2-homepage';
import Navigation from '../shared/nav/Navigation_v2';
import Footer from '../shared/footer/Footer-home';

// import styles from "../../styles/globals.css";

const terrainProvider = createWorldTerrain({
  // requestWaterMask : true,
  requestVertexNormals : true
});
// const position = Cartesian3.fromDegrees(-74.0707383, 40.7117244, 100);
const ionImageryProvider = new IonImageryProvider({ assetId: 3812 });

export default function Cesium() {
    const [openskyData, setOpenSkyData] = useState([]);    // const [reducedData, setReducedData] = useState<null | []>([]);
    const [windowSize, setWindowSize] = useState([window.innerWidth, window.innerHeight])

    useEffect(()=>{
      // const handleWindowSize = () => {setWindowSize([window.innerWidth, window.innerHeight])}

      // window.addEventListener('resize', handleWindowSize)
    })

    const returnPromisesTitle = () => {

      if (windowSize[0] < 600)
      {
        return "Our Promise"
      }
      else {
        return "SkyIT Promise"
      }
    }

    useEffect(() => {
        const asyncFunction = async() =>{
            try {
                await axios.get('https://opensky-network.org/api/states/all')
                    .then((res: { data: { states: SetStateAction<never[]>; }; }) => {
                        setOpenSkyData(res.data.states);
                    });
                    
            } catch (error){
                return error;
            }
        }

       const windowHeight = () => {
        const handleWindowSize = () => {setWindowSize([window.innerWidth, window.innerHeight])}
        window.addEventListener('resize', handleWindowSize)
      }
        asyncFunction();
        windowHeight();
        
      }, []);  

    const reducedData = useMemo(() => {
      const tmp:[] = [];
      for (var i = 0; i < openskyData.length; i = i + 200){
        // console.log(openskyData[i]);
        tmp.push(openskyData[i]);
      }
      return tmp;
    }, [openskyData]);

    const getDate = (timestamp: number): Date => {
      return new Date(timestamp * 1000);
    };

    const viewport = {
      heading: 0,
      pitch: -1.4,  
      roll: 0 
    } 

    return (
      <>
      <div className='credit-display' id='2'>1</div>
      <Viewer 
      className='viewer'
        
        timeline={false}
        fullscreenButton={false}
        navigationHelpButton={false}
        projectionPicker={false}
        sceneModePicker={false}
        homeButton={false}
        geocoder={false}
        baseLayerPicker={false}
        animation={false}
        creditContainer={"2"}
        terrainProvider={terrainProvider}  
        imageryProvider={ionImageryProvider}
      >
        <div className='HomePage-Nav-Div'>
          {/* <div className='HomePage-Nav-Wrapper'> */}
            <Navigation />
          {/* </div> */}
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
        <div className='globe-cover'></div>
        {/* <Camera 
          position={Cartesian3.fromDegrees(-74.0707383, 40.7117244, 100)}
          up={Cartesian3.fromDegrees(-74.0707383, 40.7117244, 0)}
        /> */}
        {/* <CameraFlyHome duration={6} once /> */}
        <CameraFlyTo duration={7} 
          once 
          destination={Cartesian3.fromDegrees(-74.0707383, 40.7117244, 8000000)}
          orientation={viewport}/>
        <Globe enableLighting />
        <Clock
        startTime={JulianDate.fromIso8601("2023-03-24")}
        currentTime={JulianDate.fromIso8601("2023-03-24")}
        stopTime={JulianDate.fromIso8601("2100-03-25")}
        clockRange={ClockRange.LOOP_STOP} // loop when we hit the end time
        clockStep={ClockStep.SYSTEM_CLOCK_MULTIPLIER}
        multiplier={2000} // how much time to advance each tick
        shouldAnimate={true} // Animation on by default
        
      />
          {reducedData && reducedData.map((data) => (
              data[16] === 0 && data[5] && data[6] &&
              <Entity key={data} position={Cartesian3.fromDegrees(parseFloat(data[5]), parseFloat(data[6]))}>
                  <BillboardGraphics 
                      // image={"https://img.icons8.com/doodle/48/null/airplane-take-off.png"}
                      //image={"https://img.icons8.com/external-konkapp-outline-color-konkapp/64/null/external-airplane-transportation-konkapp-outline-color-konkapp.png"}
                      scale={0.4}
                  />
                  {/* <a target="_blank" href="https://icons8.com/icon/qC_dhM0a7ebN/airplane-take-off">Airplane Take Off</a> 
                  icon by <a target="_blank" href="https://icons8.com">Icons8</a> */}
                  {/* <PointGraphics pixelSize={10} /> */}
                  <EntityDescription>
                  <h1>Origin Country: {data[2]}</h1>
                  <p>Local Time: {getDate(data[3]).toISOString()}</p>
                  </EntityDescription>
              </Entity>
          ))}
      </Viewer>
      </>
  )
}