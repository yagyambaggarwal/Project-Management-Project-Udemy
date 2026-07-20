import { text } from "express";
import Mailgen from "mailgen";

const emailVerificationMailgenContent =(username, verificationUrl) => {
    return {
        body : {
            name : username,
            intro : "Welcome to our app. Excited to have you onboard!",
            action : {
                instructions : 
                    "To verify the email, click on the button below",
                
                button : {
                    text : "Click Here",
                    color : "#22BC66",
                    link : verificationUrl,
                }
            },
            outro : "Need any help? Write us an email."
        }
    }
}


const forgotPasswordMailgenContent = (username, passwordResetUrl) => {
    return {
        body : {
            name : "username",
            intro : "Forgot your password, Worry not!",
            action : {
                instructions : "Click the button below",
                button : {
                    text : "Reset Password",
                    color : "#2222bbcc",
                    link : passwordResetUrl
                }
            },
            outro : "For any further assistance, write us an email."
        }
    }
}


export {
    forgotPasswordMailgenContent,
    emailVerificationMailgenContent
}