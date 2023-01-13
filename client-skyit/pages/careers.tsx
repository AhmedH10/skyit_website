import type { NextPage } from "next";
import Head from "next/head";


const Careers: NextPage = () => {
	//add onclick event for job popup
return (
<>
    <Head>
        <title>Culture</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
    </Head>
    <p>CAREERS PAGE</p>
	<body>
		{/*Join the Family*/}
		<div>
			<div>
				<h2>Join the Family!</h2>
				<p>
					Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
					Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum.
				</p>
				<button>Join Now</button>
			</div>
		</div>
		
		{/*Work with Us*/}
		<div>
			<div>
				<h3>Why Work With Us</h3>
				{/*add img of the moon*/}
				<p>
					Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. 
					Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida. 
					Rhoncus, egestas egestas et elit donec orci.
				</p>
			</div>
			<div>
				<img></img> {/*add icon of Ori Badran*/}
			</div>
		</div>
		
		{/*Open Positions: */}
		<div>
			<h3>Open Positions:</h3>
			<div>
				
			</div>
		</div>
	</body>
</>
);
};

export default Careers;