import { FaAngleDown  } from "react-icons/fa6";
import { useState } from "react";

// local imports
import style from './faq.module.css'


function FAQ(props){
    const {ques, ans} = props.faq;
    const [toggle, setToggle] = useState(false);

    return (
        <div className={`${style["faq-card"]}`}>

            <div className={`${style["faq-header"]} gap-2 d-flex align-items-center justify-content-between`} onClick={() => setToggle(!toggle)} >
                <h5>{ques}</h5>

                <button className={`${style["faq-btn"]}`}>
                    <FaAngleDown className={`${style["faq-icon"]} ${toggle ? style["rotate"] : ""}`}  />
                </button>
            </div>

            {toggle && ( <div className={`${style["faq-body"]}`}>
                    <p>{ans}</p>
                </div>
            )}

        </div>
    )
}

export default FAQ