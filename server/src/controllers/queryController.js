const askGemini = require("../services/aiService");
const { getAllBoards, getBoardData } = require("../services/mondayService");
const calculateAnalytics = require("../services/analyticsService");

const askQuestion = async (req, res) => {

    try {

        const boards = await getAllBoards();

        const dealBoard = boards.boards.find(b =>
            b.name.toLowerCase().includes("deal")
        );

        const workBoard = boards.boards.find(b =>
            b.name.toLowerCase().includes("work")
        );

        if (!dealBoard || !workBoard) {
            return res.status(404).json({
                message: "Boards not found"
            });
        }

        const deals = await getBoardData(dealBoard.id);
        const workOrders = await getBoardData(workBoard.id);

        const prompt = `
You are a Business Intelligence Agent.

Deals

${JSON.stringify(deals)}

Work Orders

${JSON.stringify(workOrders)}

Question

${req.body.question}
`;

        const answer = await askGemini(prompt);

        res.json({
            answer
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports = {
    askQuestion
};