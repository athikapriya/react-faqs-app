import { v4 as uuidv4 } from "uuid";


export const faqsData = [
    {
        id : uuidv4(),
        ques : "Do you take reservations?",
        ans  : 'Yes — online via OpenTable or by calling us at 01987942897. We recommend booking 48+ hours ahead on weekends.'
    },
    {
        id : uuidv4(),
        ques : "Do you accommodate dietary restrictions?",
        ans : "Yes. We have vegetarian, vegan, and gluten-free options. Mention allergies when reserving or when ordering."
    },
    {
        id : uuidv4(),
        ques : "Do you offer catering?",
        ans : "Yes, for parties of 20+. Contact events@example.com with your date and guest count."
    },
    {
        id : uuidv4(),
        ques :  "What are your hours?",
        ans : "Monday–Thursday 11am–9pm, Friday–Saturday 11am–11pm. Closed Sundays."
    },
    {
        id : uuidv4(),
        ques : "Do you have a private dining room?",
        ans : "Yes — fits up to 18 guests. Available for corporate events and private parties. Minimum spend applies."
    }
]