import './stylesheets/Help.css'
import WIP from '../../assets/components/WIP';
import { useState } from 'react';

function Help() {

    const [show1, setShow1] = useState(false);
    const [show2, setShow2] = useState(false);
    const [show3, setShow3] = useState(false);

    return (
        <>
            <title>Help | Games on Demand</title>
            <div className='q1'>
                <span className='q1-wrapper' onClick={() => {setShow1(old => !old)}}>
                <h1>Question: What is Games on Demand? <span className="material-symbols-outlined">arrow_drop_down</span></h1>
                <div className={`${show1 ? "q1-on" : "q1-off"}`}>
                    <pre>
                        <h2>Answer</h2>
                        <p>Games on Demand is a website designed for practice and as a showcase of my skills. This websites shows what I can
                            do in roughly a month and a half of development single handedly. This isn't meant to be a real product or service
                            in any way, and is merely a skill demonstration.
                        </p>
                    </pre>
                </div>
                </span>
            </div>
            
            <div className='q2'>
                <span className='q2-wrapper' onClick={() => {setShow2(old => !old)}}>
                <h1>Question: What can I do on Games on Demand? <span className="material-symbols-outlined">arrow_drop_down</span></h1>
                <div className={`${show2 ? "q2-on" : "q2-off"}`}>
                    <pre>
                        <h2>Answer</h2>
                        <p>Right now, overall functionality is limited.</p>
                    </pre>
                </div>
                </span>
            </div>

            <div className='q3'>
                <span className='q3-wrapper' onClick={() => {setShow3(old => !old)}}>
                <h1>Question: Is Games on Demand meant to be monetized in any way? <span className="material-symbols-outlined">arrow_drop_down</span></h1>
                <div className={`${show3 ? "q3-on" : "q3-off"}`}>
                    <pre>
                        <h2>Answer</h2>
                        <p>No, not at all.</p>
                    </pre>
                </div>
                </span>
            </div>
        </>
    );
}

export default Help;