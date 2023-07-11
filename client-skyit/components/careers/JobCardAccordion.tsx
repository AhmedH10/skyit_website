import React, {useState} from 'react';
import styles from "./Careers.module.scss";
import {Button} from 'react-bootstrap';
import {MdOutlineKeyboardArrowUp, MdOutlineKeyboardArrowDown} from 'react-icons/md';
import Image from "next/image";
import Rect from "../../public/assets/Rect332.png";
import Here from "../../public/assets/Vector1.png";
import Time from "../../public/assets/Vector2.png";
import Rect1 from "../../public/assets/Rect1.png";
import Rect13 from "../../public/assets/Rect13.png";
import canadaRemoteButton from "../../public/assets/canadaRemoteButton.png.png";
import Rect2 from "../../public/assets/Rect2.png";
import jobstyle from './jobcard.module.scss';
import IsMobileDevice from "../shared/utils/mobile_util";
import ButtonCareerComponent from "../button/ButtonCareer";

interface Props {
    info: any;
    info2: any;
    area: string;
}

const JobCardAccordion: React.FC<Props> = ({info, info2, area}) => {
    const [selected, setSelected] = useState<null | boolean>(null);

    const toggle = (i: any) => {
        if (selected === i) {
            return setSelected(null)
        }

        return setSelected(i)
    }

    const m = IsMobileDevice();

    const locW = !m ? `${176 * 0.9}px` : `${176 * 0.7}px`;
    const locH = !m ? `${42 * 0.9}px` : `${42 * 0.7}px`;
    const typeW = !m ? `${176 * 0.75}px` : `${176 * 0.6}px`;
    const typeH = !m ? `${42 * 0.9}px` : `${42 * 0.7}px`;

    return (
        <div className={styles['wrapper']}>
            <div className={styles['accordion']}>
                <header>
                    <div className={styles.border}></div>
                    <h1 className={styles.numbers}>{`${area} (${info.length})`}</h1>
                </header>
                {info.map((ele: any, i: any) => {
                    return (
                        <>
                            <div className={styles['border-wrap']}>
                                <section
                                    className={`${styles["job-desc"]} ${selected === i ? styles['after-toggle'] : styles['before-toggle']}`}
                                    key={i}>
                                    <div onClick={() => toggle(i)}>
                                        <div className={m ? jobstyle.titleContainerM : jobstyle.titleContainer}>
                                            <h1 className={m ? jobstyle.titleM : jobstyle.title}>{ele.JobTitle}</h1>
                                            <h1 className={m ? jobstyle.titleIconM : jobstyle.titleIcon}>{selected === i ? (
                                                <MdOutlineKeyboardArrowDown/>) : (<MdOutlineKeyboardArrowDown/>)}</h1>
                                        </div>
                                        <div style={{display: 'flex', paddingLeft: m ? '10px' : '30px'}}>
                                            {/*@ts-ignore('all')*/}
                                            <ButtonCareerComponent buttonIcon={Here} buttonText={ele.Location}
                                                                   buttonHeight={m ? '26px' : '42px'}
                                                                   buttonWidth={m ? '125px' : '176px'}
                                                                   iconHeight={m ? '12px' : '18px'}
                                                                   iconWidth={m ? '10px' : '16px'}
                                                                   textSize={m ? '9px' : '14px'}/>
                                            <div style={{width: '20px'}}></div>
                                            {/*@ts-ignore('all')*/}
                                            <ButtonCareerComponent buttonIcon={Time} buttonText={ele.JobType}
                                                                   buttonHeight={m ? '25px' : '42px'}
                                                                   buttonWidth={m ? '100px' : '160px'}
                                                                   iconHeight={m ? '12px' : '18px'}
                                                                   iconWidth={m ? '12px' : '18px'}
                                                                   textSize={m ? '9px' : '14px'}/>
                                        </div>

                                    </div>

                                    <div className={selected === i ? styles['show'] : styles['content']}>
                                        {/*<hr />*/}

                                        <header>
                                            {/*<h1 className={styles['inner-job-title']}>{ele.JobTitle}</h1>*/}
                                            <div style={{marginTop: '10px'}} className={m ? jobstyle.buttonContainerM : jobstyle.buttonContainer}>
                                                {/*@ts-ignore('all')*/}
                                                <ButtonCareerComponent buttonIcon={Time} buttonText={ele.Salary}
                                                                       buttonHeight={m ? '25px' : '42px'}
                                                                       buttonWidth={m ? '120px' : '160px'}
                                                                       iconHeight={'0'}
                                                                       iconWidth={'0'}
                                                                       innerMargin={'0'}
                                                                       textSize={m ? '9px' : '14px'}/>
                                                <div style={{width: m ? '8px' : '16px'}}></div>
                                                {/*@ts-ignore('all')*/}
                                                <ButtonCareerComponent buttonIcon={Time} buttonText={ele.Skill}
                                                                       buttonHeight={m ? '25px' : '42px'}
                                                                       buttonWidth={m ? '50px' : '80px'}
                                                                       iconHeight={'0'}
                                                                       iconWidth={'0'}
                                                                       innerMargin={'0'}
                                                                       textSize={m ? '9px' : '14px'}/>
                                                <div style={{width: m ? '8px' : '16px'}}></div>
                                                {/*@ts-ignore('all')*/}
                                                <ButtonCareerComponent buttonIcon={Time} buttonText={ele.Skill}
                                                                       buttonHeight={m ? '25px' : '42px'}
                                                                       buttonWidth={m ? '50px' : '80px'}
                                                                       iconHeight={'0'}
                                                                       iconWidth={'0'}
                                                                       innerMargin={'0'}
                                                                       textSize={m ? '9px' : '14px'}/>
                                                <div style={{width: m ? '8px' : '16px'}}></div>
                                                {/*@ts-ignore('all')*/}
                                                <ButtonCareerComponent buttonIcon={Time} buttonText={ele.Skill}
                                                                       buttonHeight={m ? '25px' : '42px'}
                                                                       buttonWidth={m ? '50px' : '80px'}
                                                                       iconHeight={'0'}
                                                                       iconWidth={'0'}
                                                                       innerMargin={'0'}
                                                                       textSize={m ? '9px' : '14px'}/>
                                            </div>
                                            <h5 className="fw-bold mt-5">Job Description:</h5>
                                            <ul className="mt-4">
                                                <li>{ele.Descript}</li>
                                            </ul>
                                        </header>

                                        <article>
                                            <h5 className="fw-bold">
                                                To support your success we will be providing you
                                                with:
                                            </h5>
                                            <ul className={styles["job-card-list"]}>
                                                {ele.SupportList.map((item: any, i: any) => {
                                                    return <li key={i}>{item}</li>;
                                                })}
                                            </ul>
                                        </article>

                                        <article>
                                            <ul>
                                                <li className={styles['culture']}>
                                                    The culture you will be a part of at SkyIT is
                                                    unmatched. We embrace diverse, skilled, and talented
                                                    team members like yourself who take pride in
                                                    delivering excellent results.
                                                </li>
                                            </ul>
                                        </article>

                                        <article>
                                            <h5 className="fw-bold">Day in the life:</h5>
                                            <ul className={styles["job-card-list"]}>
                                                {ele.DayInLife.map((item: any, i: any) => {
                                                    return <li key={i}>{item}</li>;
                                                })}
                                            </ul>
                                        </article>

                                        <article>
                                            <h5 className="fw-bold">What we are looking for:</h5>
                                            <ul className={styles["job-card-list"]}>
                                                {ele.WhatWeLook.map((item: any, i: any) => {
                                                    return <li key={i}>{item}</li>;
                                                })}
                                            </ul>
                                        </article>

                                        {/*<article>
                                        <h5 className="fw-bold">Key Details</h5>
                                        <ul className="list-unstyled">
                                            <li>Job Type: {ele.JobType}</li>
                                            <li>Salary: {ele.Salary}</li>
                                            <li>Location: {ele.Location}</li>
                                        </ul>
                                    </article>*/}

                                        <article className="">
                                            {/*<h5>
                                            You are a key player in our company as you help us
                                            accomplish and expand our mission to impact the
                                            Fleet Industry in not only Canada but all over the
                                            world!
                                        </h5>
                                        <h5 className="mb-4">
                                            For YOU, even Space is NOT the limit!
                                        </h5>*/}
                                            {ele.Note.length! ? (
                                                <>
                                                    <h5>Note:</h5>
                                                    <ul>
                                                        <li className={styles['note']}>{ele.Note}</li>
                                                    </ul>
                                                </>
                                            ) : null}
                                        </article>

                                        {/*<footer className="d-flex flex-column align-items-center">
                                        <p>
                                            If you have what it takes to make a difference send
                                            your resume to admin@skyit.services
                                        </p>
                                        {/*<p>Send your resume to admin@skyit.services</p>
                                        <Button
                                            variant=""
                                            href="mailto:admin@skyit.services?subject=Job Application"
                                            className={styles["btn-about"]}
                                        >
                                            Apply Now
                                        </Button>
                                    </footer>*/}
                                        <div className="text-center">
                                            <Button variant="" type="submit" style={{
                                                border: "none",
                                                background: "none",
                                                padding: 0,
                                                height: '50'
                                            }}>
                                                <img className={styles.btn}
                                                     src="https://www.linkpicture.com/q/ApplyN_2.png"/>
                                            </Button>
                                        </div>
                                        <h1 className={styles['arrow']} onClick={toggle}>{selected === i ? (
                                            <MdOutlineKeyboardArrowUp/>) : (<MdOutlineKeyboardArrowUp/>)}</h1>
                                    </div>
                                </section>
                            </div>
                        </>

                    );
                })}
            </div>
        </div>

    )
}

export default JobCardAccordion
