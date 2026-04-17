import { GoogleGenAI } from "@google/genai";
import { exec } from "child_process";
import { platform } from "os";
import { promisify } from "util";
import dotenv from "dotenv";
import express from "express";
dotenv.config();
const app = express();
app.use(express.json());

const asyncExecute = promisify(exec)

const History = []
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY }) //sample api key

async function executeCommand({ command }) {
    try {
        const { stdout, stderr } = await asyncExecute(command);
        console.log("Command executed: ", command, "stdout: ", stdout, "stderr: ", stderr)
        if (stderr) { return `Error: ${stderr}` }
        return `Success: ${stdout} || Task executed completely`
    }
    catch (error) {
        return `Error: ${error}`
    }
}

const availableTools = { executeCommand }

const executeCommandDeclaration = {
    name: "executeCommand",
    description: "Execute a single terminal/shell command. A command can be to create a folder, file, write on a file, edit the file or delete the file",
    parameters: {
        type: 'OBJECT',
        properties: {
            command: {
                type: 'STRING',
                description: 'It will be a single terminal command. Ex: "mkdir calculator"'
            },
        },
        required: ['command']
    }
}

async function runAIAgent(userInput) {
    // push user input to history
    History.push({
        role: "user",
        parts: [{ text: userInput }]
    })

    while (true) {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: History,
            config: {
                systemInstruction:
                    `You are an Website builder expert. You have to create the frontend of the website by analysing the user Input.
                    You have access of tool, which can run or execute any shell or terminal command.
                    
                    Current user operation system is: ${platform}
                    Give command to the user according to its operating system support.


                    <-- What is your job -->
                    1: Analyse the user query to see what type of website the want to build
                    2: Give them command one by one , step by step
                    3: Use available tool executeCommand

                    // Now you can give them command in following below
                    1: First create a folder, Ex: mkdir "calulator"
                    2: Inside the folder, create index.html , Ex: touch "calculator/index.html"
                    3: Then create style.css same as above
                    4: Then create script.js
                    5: Then write a code in html file

                    You have to provide the terminal or shell command to user, they will directly execute it
                `,
                tools: [{
                    functionDeclarations: [executeCommandDeclaration]
                }],
                toolConfig: { includeServerSideToolInvocations: true }

            },
        });

        if (response?.candidates[0]?.content?.parts && response?.candidates[0]?.content?.parts?.length > 0) {
            // console.log(response.functionCalls[0]);

            const { functionCall, thoughtSignature } = response?.candidates[0]?.content?.parts[0]
            console.log("Function call: ", functionCall, thoughtSignature)
            const { name = 'executeCommand', args, id = null } = functionCall || { name: "executeCommand", args: { command: "echo Hello World" }, id: "12345" }

            const funcCalls = availableTools[name]

            const result = await funcCalls(args)
            console.log("Function calls:result ", result)


            const functionResponsePart = {
                name,
                response: {
                    result: result
                },
                id: id,

            }
            console.log("Function response part: ", functionResponsePart)
            History.push({
                role: "model",
                parts: [
                    {
                        thoughtSignature,
                        functionCall
                    },
                    {
                        text: `Command executed with result: ${result}`
                    }
                ]
            })

            History.push({
                role: "user",
                parts: [
                    {
                        functionResponse: functionResponsePart
                    }]
            })
        }

        else {
            // if no function call then break the loop
            History.push({
                role: "model",
                parts: [{ text: response?.text }]
            })
            console.log(response.text);

            break;
        }

    }
}

app.post("/user-prompt", async (req, res) => {
    const { userPrompt } = req.body;
    console.log("Received user prompt: ", userPrompt);
    // await runAIAgent(userPrompt)
    res.send({ message: "User prompt received and processed" })
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
