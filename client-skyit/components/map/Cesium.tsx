import { Viewer, Entity, PointGraphics, EntityDescription, BillboardGraphics } from 'resium'
import { Cartesian3, createWorldTerrain } from "cesium";
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { resolve } from 'path';
import airplane_icon from '../../public/assets/airplane_icon.png';

const terrainProvider = createWorldTerrain();
const position = Cartesian3.fromDegrees(-74.0707383, 40.7117244, 100);

export default function Cesium() {
    const [openskyData, setOpenSkyData] = useState([]);

    useEffect(() => {
        const asyncFunction = async() =>{
            try {
                await axios.get('https://opensky-network.org/api/states/all')
                    .then(res => {
                    //console.log(temp.data);
                        setOpenSkyData(res.data.states);

                        console.log(res.data.states);
                        console.log(res.data.states[0][5]);
                    });
            } catch (error){
                return error;
            }
        }
        asyncFunction();
      }, []);

      const getDate = (timestamp: number): Date => {
        return new Date(timestamp * 1000);
      };
    //   function getPromise(){
    //     return new Promise((resolve) => {
    //         setTimeout(() => {
    //             console.log("Promise Executed...");

    //             resolve("1");
    //         }, 1000)
    //     })
    //   }

    // const findEntity = () => {
    //     if (!openskyData || openskyData.length === 0){
    //         return;
    //     } else {
    //     let tmp = openskyData?.length;
    //     console.log("opensky",openskyData);
        
    //     <Viewer 
    //         style={{
    //             position: "absolute",
    //             top: 0,
    //             left: 0,
    //             right: 0,
    //             bottom: 0,
    //         }} 
    //         terrainProvider={terrainProvider}
    //     >
    //     {openskyData && openskyData.map((data) => (
    //         data[5] && data[6] &&
    //         <Entity key={data} position={Cartesian3.fromDegrees(parseFloat(data[5]), parseFloat(data[6]))}>
    //             <PointGraphics pixelSize={10} />
    //             <EntityDescription>
    //             <h1>Tokyo</h1>
    //             <p>Tokyo!</p>
    //             </EntityDescription>
    //         </Entity>
    //     ))}
    //     </Viewer>
    // }
    // }

  return (
    <Viewer 
    style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }} 
      terrainProvider={terrainProvider}
    >
        {openskyData && openskyData.map((data) => (
            data[5] && data[6] &&
            <Entity key={data} position={Cartesian3.fromDegrees(parseFloat(data[5]), parseFloat(data[6]))}>
                <BillboardGraphics 
                    image={"https://img.icons8.com/doodle/48/null/airplane-take-off.png"}
                    scale={0.5}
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
       {/* <>{findEntity()}</> */}
     </Viewer>
  )
}