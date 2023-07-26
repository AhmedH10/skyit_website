import styles from "../footer/Footer.module.scss";
import { useRouter } from "next/router";
import Image from "next/image";
import Link from 'next/link';
import {useEffect} from "react"
import logo from "../../../public/assets/skyit-icon.png";
import Youtube from "../../../public/assets/YouTube.png";
import Linkedin from "../../../public/assets/LinkedIn.png";
import Instagram from "../../../public/assets/Instagram.png";
import Mail from "../../../public/assets/Email.png";
import iconLine from "../../../public/assets/iconsLine.svg";
const Footer = () => {

  const router = useRouter();
  const {route} = useRouter();

  const goToHomePage = () => {

    if (router.pathname!=="/")
    {
      router.push({
        pathname: "/"
      }, undefined, {scroll: false})
    }

    else {
      window.location.reload()
    }
  }



  const handlePrivacyClick = () => {
    window.open('https://testorion.blob.core.windows.net/asset/other/059b2ee7-9739-42b2-9ed2-79ff187010ac_Bechtel_other_DT13S722125410_20230721-193351?se=2023-07-21T20%3A34%3A01Z&sp=rt&sv=2020-10-02&sr=b&sig=ChaMkmK4pUCFrmKSmUT545cuak/6Tlm8u3dHBqS7DCs%3D', '_blank');
  };

  const handleCareersClick = () => {
    router.push('/careers');
  };

  const handleContactClick = () => {
    router.push('/contact-us');
  };

  return (
    <>
      <div className={styles['wholeDiv']}>
        <hr className={styles['footer-line']}></hr>

        <div className={styles['image']}>
          <Image
            className={styles['skyItLogo']}
            src={logo}
            alt="navbar"
            height={320}
            width={600}
            sizes="100vw"
            onClick={()=>{goToHomePage()}}
          />
        </div>
            
           
    <div className={styles["icons"]}>
      <div className={styles["icons-container"]}>
    <div><h6  className={styles["icons-header"]}>Connect with us:</h6></div>

    <div className={styles['image-icons']}>

    <p className={styles["icons-picture1"]}>
        <span className={styles["highlight"]}>
          <button className={styles["image-button"]} onClick={() => router.push("https://www.linkedin.com/company/skyit-services")}>
            <Image
            src={Linkedin}
            height={60}
            width={70}
            alt="Linkedin"
            />
          </button>
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
          <button className={styles["image-button"]} onClick={() => router.push("https://www.instagram.com/skyit.services/?hl=en")}>
            <Image
            src={Instagram}
            height={60}
            width={70}
            alt="Instagram"
            />
          </button>
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
          <button className={styles["image-button"]} onClick={() => router.push("https://www.youtube.com/@gbcsgroupmedia1472/videos")}>
            <Image
            src={Youtube}
            height={60}
            width={70}
            alt="Youtube"
            />
          </button>
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
        <button className={styles["image-button"]} onClick={() => router.push("/contact-us")}>
          <Image
          src={Mail}
          height={60}
          width={70}
          alt="Email"
          />
          </button>
        </span>
      </p>
    </div>
    <div className={styles['icons-line']} style={{pointerEvents: "none"}}>
      <Image
        src={iconLine}
        alt="image"
        sizes="100vw"
        />
    </div>
    </div>
  </div>
        
        <div className={styles['footer-text']}>
          <h4 className={styles['footer-top']}>PIONEERING AVIATION TECHNOLOGY OF THE FUTURE</h4>
          <h5 className={styles['footer-bottom']}>SkyIT is a Proud Subsidiary of GBCS Group</h5>
        </div>

        <h3 className={styles['text-bottom']} >
          <ul>
            <li>
              <button onClick={handlePrivacyClick} style={{
                  border: 'none',
                  background: 'none',
                  padding: '0',
                  margin: '0',
                  cursor: 'pointer',
                  color: 'white'}}
                >
                Privacy
              </button>
            </li>
            <li>
              <button onClick={handleCareersClick} 
              style={{
                  border: 'none',
                  background: 'none',
                  padding: '0',
                  margin: '0',
                  cursor: 'pointer',
                  color: 'white'}}
                >
                Careers
              </button>
            </li>
            <li>
              <button onClick={handleContactClick} style={{
                  border: 'none',
                  background: 'none',
                  padding: '0',
                  margin: '0',
                  cursor: 'pointer',
                  color: 'white'}}
                >
                Contact
              </button>
            </li>
          </ul>
        </h3>
      </div>
    </>
  );
};

export default Footer;
