export const loginTestData = {
    baseUrl: "https://katalon-demo-cura.herokuapp.com/",
    pageTitle: "CURA Healthcare Service",
    validCredentials: {
        username: "John Doe",
        password: "ThisIsNotAPassword",
    },
    invalidCredentials: {
        username: "John Smith",
        password: "ThisIsNotAPassword",
    },
    loginPrompt: "Please login to make appointment.",
    loginFailureMessage: "Login failed! Please ensure the username and password are valid.",
    authenticatedNavigation: ["History", "Profile", "Logout"] as const,
} as const;
