import React, { useEffect, useState } from "react";
import './TickTock.css';
import { motion } from "motion/react";
export default function TickTock() {
    const [time, setCurrent] = useState(new Date().toLocaleTimeString());
    const [showing, setShowing] = useState([]);
    const [view, setView] = useState(false);
    const [conform, setConform] = useState(false);
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(new Date().toLocaleTimeString());
        }, 1000)
    }, [])
    const show = (i) => {
        setShowing(p => [...p, i]);
        //alert('current time :', i ) using this 'alert(`current time :`+ i) or   alert(`current time ${i}`)' the alert only accepts single argument 
        //only we use template literals to show multiple values in alert
    }
    const clear = () => {
      setView(true)
    }
    const check = () => {
         setShowing([]);
        setView(false);
    } 
    return (
        <>
            <div className="time center">
                <div className={`confrom col-center center ${view ? 'show' : 'show-oof'}`}>
                    <h3>you want to Reset ?</h3>
                    <div className={`btns center`} >
                        <button className="s-btn" onClick={check}>yes</button>
                        <button className="s-btn" onClick={() => setView(false)}>no</button>
                    </div>
                </div>
                <h1>Tick-Tock Tracker</h1>
                <div className="time-container center col-center">
                    <b>Time</b>
                    <p>{time}</p>
                    <button className="s-btn" onClick={() => show(time)}>Freeze time</button>
                </div>
                <div className="t-show col-center center">
                    {showing.length == 0 ? <div className="of-show center"><p>no time Freeze ...?</p></div> :
                        (
                            showing.map((currenttime, i) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 50, scale: 0 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true, amount: 0.5 }}
                                    transition={{ duration: 0.3 }}
                                    key={i + 1} className="c-time center">
                                    <p>{i + 1}.Recorded at : {currenttime}</p>
                                </motion.div>
                            ))
                        )
                    }
                </div>
                <button className="s-btn" onClick={clear}>clear</button>
            </div>
        </>
    )
}