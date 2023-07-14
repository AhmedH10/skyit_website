import styles from "../footer/Footer.module.scss";
import { useRouter } from "next/router";
import Image from "next/image";
import logo from "../../../public/assets/skyit-icon.png";
import Youtube from "../../../public/assets/YouTube.png";
import Linkedin from "../../../public/assets/LinkedIn.png";
import Instagram from "../../../public/assets/Instagram.png";
import Mail from "../../../public/assets/Email.png";
import iconLine from "../../../public/assets/iconsLine.svg";

const Footer = () => {

  const router = useRouter();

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
          />
        </div>
            
           
    <div className={styles["icons"]}>
      <div className={styles["icons-container"]}>
    <div><h6  className={styles["icons-header"]}>Connect with us:</h6></div>

    <div className={styles['image-icons']}>

      <p className={styles["icons-picture1"]}>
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

        <h3 className={styles["text-bottom"]}>
          <ul>
            <li>Privacy</li>
            <li>Legal</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </h3>
      </div>
    </>
  );
};

export default Footer;
