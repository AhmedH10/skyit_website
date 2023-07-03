import React, { useState } from 'react';
import styles from "./Careers.module.scss";
import { Button } from 'react-bootstrap';
import {MdOutlineKeyboardArrowUp, MdOutlineKeyboardArrowDown} from 'react-icons/md'
import Image from "next/image";
import Rect from "../../public/assets/Rect332.png";
import Here from "../../public/assets/Vector1.png";
import Time from "../../public/assets/Vector2.png";
import Rect1 from "../../public/assets/Rect1.png";
import Rect2 from "../../public/assets/Rect2.png";

interface Props {
    info: any;
    info2: any;
    area: string;
}

const style = {
    marginTop: '7rem!important'
}

const JobCardAccordion: React.FC<Props> = ({ info, info2, area }) => {
    const [selected, setSelected] = useState<null | boolean>(null);

    const toggle = (i: any) => {
        if (selected === i) {
            return setSelected(null)
        }

        return setSelected(i)
    }

    return (
        <>
        <div className={styles['wrapper']}>
            <div className={styles['accordion']}>
                <header>
                  <div className={styles.border}></div>
                  <h1 className={styles.numbers}>{`${area} (${info.length})`}</h1>
                </header>
                {info.map((ele: any, i: any) => {
                    return (
                        <>
                            <section className={styles["job-desc"]} key={i}>
                                <div className={styles['title']} onClick={() => toggle(i)}>
                                    <div>
                                        <h1 className={styles['jobtitle']}>{ele.JobTitle}</h1>
                                        <div className={styles.borImg}>
                                          <Image width={255} height={110} src={Rect1} alt="Border Image"/>
                                        </div>
                                        <div className={styles.jobLocType}>
                                          <div className={styles.here}>
                                            <Image width={16} height={20} src={Here} alt="Location of Job" />
                                          </div>
                                          <div className={styles.jobLoc}>{ele.Location}</div>
                                          <div className={styles.borImg1}>
                                            <Image width={220} height={110} src={Rect1} alt="Border Image"/>
                                          </div>
                                          <div className={styles.time}>
                                            <Image width={16} height={18} src={Time} alt="Format of Job" />
                                          </div>
                                          <div className={styles.jobType}>{ele.JobType}</div>
                                        </div>
                                    </div>
                                    <h1 className={styles.DropDownArray}>{selected === i ? <MdOutlineKeyboardArrowDown></MdOutlineKeyboardArrowDown> : <MdOutlineKeyboardArrowDown></MdOutlineKeyboardArrowDown>}</h1>
                                </div>

                                <div className={selected === i ? styles['show'] : styles['content']}>
                                {/*<hr />*/}

                                    <header>
                                        {/*<h1 className={styles['inner-job-title']}>{ele.JobTitle}</h1>*/}
                                        <div>
                                        <div className={styles.rect}>
                                            <Image width={250} height={110} src={Rect1} alt="Format of Job" />
                                        </div>
                                        <div className={styles.salary}>{ele.Salary}</div>
                                        <div className={styles.rect1}>
                                          <Image width={140} height={110} src={Rect2} alt="Format of Job" />
                                        </div>
                                        <div className={styles.skill}>{ele.Skill}</div>
                                        <div className={styles.rect2}>
                                          <Image width={140} height={110} src={Rect2} alt="Format of Job" />
                                        </div>
                                        <div className={styles.skill1}>{ele.Skill}</div>
                                        <div className={styles.rect3}>
                                          <Image width={140} height={110} src={Rect2} alt="Format of Job" />
                                        </div>
                                        <div className={styles.skill2}>{ele.Skill}</div>
                                            <h5 className={styles.jobDescHeader} >Job Description:</h5>
                                            <li className="m-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.</li>
                                    
                                    </header>

                                    {/* <article>
                                        <h5 className="fw-bold">
                                            To support your success we will be providing you
                                            with:
                                        </h5>
                                        <ul className={styles["job-card-list"]}>
                                            {ele.SupportList.map((item: any, i: any) => {
                                                return <li key={i}>{item}</li>;
                                            })}
                                        </ul>
                                    </article> */}
{/* 
                                    <article>
                                        <p className="m-5">
                                            The culture you will be a part of at SkyIT is
                                            unmatched. We embrace diverse, skilled, and talented
                                            team members like yourself who take pride in
                                            delivering excellent results.
                                        </p>
                                    </article> */}

                                    <article>
                                        <h5 className="fw-bold">Day in the Life:</h5>
                                        {/* <ul className={styles["job-card-list"]}> */}
                                            {/* {ele.DayInLife.map((item: any, i: any) => {
                                                return <li key={i}>{item}</li>;
                                            })} */}

                                            <li className="m-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.</li>
                                        {/* </ul> */}
                                    </article>

                                    {/* <article>
                                        <h5 className="fw-bold">What we are looking for:</h5>
                                        <ul className={styles["job-card-list"]}>
                                            {ele.WhatWeLook.map((item: any, i: any) => {
                                                return <li key={i}>{item}</li>;
                                            })}
                                        </ul>
                                    </article> */}

                                    {/*<article>
                                        <h5 className="fw-bold">Key Details</h5>
                                        <ul className="list-unstyled">
                                            <li>Job Type: {ele.JobType}</li>
                                            <li>Salary: {ele.Salary}</li>
                                            <li>Location: {ele.Location}</li>
                                        </ul>
                                    </article>*/}

                                    <article>
                                        {/* <h5>
                                            You are a key player in our company as you help us
                                            accomplish and expand our mission to impact the
                                            Fleet Industry in not only Canada but all over the
                                            world!
                                        </h5>
                                        <h5 className="mb-4">
                                            For YOU, even Space is NOT the limit!
                                        </h5> */}
                                        {/* {ele.Note.length! ? ( */}
                                            <>
                                                <h5 className="fw-bold">Note:</h5>
                                                <li className="m-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu.</li>
                                            </>
                                        {/* // ) : null} */}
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
                                      <Button className="btn" variant="" type="submit" style={{ border: "none", background: "none", padding: 0,  height: '50'}}>
                                      <img className={styles.btn} src="https://www.linkpicture.com/q/ApplyN_2.png" style={{maxWidth: '40%', maxHeight: '50%' }} />
                                      </Button>
                                    </div>
                                    <h1 className="text-center mt-3"><MdOutlineKeyboardArrowUp></MdOutlineKeyboardArrowUp></h1>
                                    
                                  </div>
                            </section>
                        </>

                    );
                })}
            </div>
        </div>
</>
    )
}

export default JobCardAccordion
