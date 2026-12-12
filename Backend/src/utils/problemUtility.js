// utils/problemUtility.js

const axios = require("axios");

// LANGUAGE IDS
const getLanguageById = (lang) => {
    if (!lang) return null;
    const languages = {
        "c++": 54,
        "cpp": 54,
        "java": 62,
        "javascript": 63,
        "js": 63,
        "python": 71,
        "py": 71
    };

    return languages[lang.toLowerCase()];
};

const SubmitBatch = async (submission) => {
    const apiKey = process.env.RAPIDAPI_KEY || process.env.JUDGE0_API_KEY;
    const apiHost = process.env.RAPIDAPI_HOST || process.env.JUDGE0_API_HOST || "judge0-ce.p.rapidapi.com";
    const submitUrl = process.env.JUDGE0_SUBMIT_URL || "https://judge0-ce.p.rapidapi.com/submissions/batch";

    if (!apiKey) {
        throw new Error("Judge0 RapidAPI Key is not configured in Backend .env (RAPIDAPI_KEY)");
    }

    const options = {
        method: "POST",
        url: submitUrl,
        params: {
            base64_encoded: "false"
        },
        headers: {
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": apiHost,
            "Content-Type": "application/json"
        },
        data: {
            submissions: submission
        }
    };

    try {

        const response = await axios.request(options);

        return response.data;

    }
    catch (error) {

        console.error(error);

        throw error;
    }
};


// WAIT FUNCTION
const waiting = (timer) => {

    return new Promise((resolve) => {

        setTimeout(resolve, timer);

    });

};


const SubmitToken = async (tokens) => {
    const apiKey = process.env.RAPIDAPI_KEY || process.env.JUDGE0_API_KEY;
    const apiHost = process.env.RAPIDAPI_HOST || process.env.JUDGE0_API_HOST || "judge0-ce.p.rapidapi.com";
    const resultUrl = process.env.JUDGE0_RESULT_URL || "https://judge0-ce.p.rapidapi.com/submissions/batch";

    if (!apiKey) {
        throw new Error("Judge0 RapidAPI Key is not configured in Backend .env (RAPIDAPI_KEY)");
    }

    const options = {
        method: "GET",
        url: resultUrl,
        params: {
            tokens: tokens.join(","),
            base64_encoded: "false",
            fields: "*"
        },
        headers: {
            "x-rapidapi-key": apiKey,
            "x-rapidapi-host": apiHost
        }
    };

    // MAX 10 RETRIES
    for (let i = 0; i < 10; i++) {

        try {

            const response = await axios.request(options);

            const result = response.data;

            const isResultObtained = result.submissions.every(
                (r) => r.status.id > 2
            );

            if (isResultObtained) {

                return result.submissions;

            }

            await waiting(1000);

        }
        catch (error) {

            console.error(error);

            throw error;
        }
    }

    throw new Error("Execution timeout");
};


module.exports = {
    getLanguageById,
    SubmitBatch,
    SubmitToken
};

