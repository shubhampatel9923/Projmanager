const verificationMailTemplate = (username, verificationUrl) => {
    return {
        body: {
            name: username,
            intro: "Welcome to ProjManagement! We're excited to have you on board.",
            action: {
                instructions:
                    "Please click the button below to verify your email address:",
                button: {
                    color: "#22BC66",
                    text: "Verify Email",
                    link: verificationUrl,
                },
            },
            outro: "If you did not create an account, no further action is required.",
        },
    };
};

const forgotPasswordMailTemplate = (username, resetUrl) => {
    return {
        body: {
            name: username,
            intro: "You have received this email because a password reset request for your account was received.",
            action: {
                instructions:
                    "Click the button below to reset your password. This link is valid for 20 minutes:",
                button: {
                    color: "#DC4D2F",
                    text: "Reset Password",
                    link: resetUrl,
                },
            },
            outro: "If you did not request a password reset, no further action is required on your part.",
        },
    };
};

export { verificationMailTemplate, forgotPasswordMailTemplate };
