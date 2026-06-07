import { useState } from "react";

// local imports
import { faqsData } from "./faqsData";
import FAQ from "./faq";
import style from './faqs.module.css';


function FAQS(){
    const [faqs, setFaqs] = useState(faqsData);

    return (
        <div className={`${style["faqs-container"]} d-flex justify-content-center align-items-center flex-column`}>
            <div className={`${style["faq-wrapper"]}`}>
                <h1 className={`${style["faq-title"]}`}>Frequently Asked Questions</h1>
            
                <section>
                    {faqs.map((faq) =>  <FAQ key={faq.id} faq={faq} /> )}
                </section>
            </div>
        </div>
    )
}

export default FAQS