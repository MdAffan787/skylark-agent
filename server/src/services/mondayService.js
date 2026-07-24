const axios = require("axios");

const API_URL = "https://api.monday.com/v2";

async function execute(query) {
    const response = await axios.post(
        API_URL,
        { query },
        {
            headers: {
                Authorization: process.env.MONDAY_API_KEY,
                "Content-Type": "application/json"
            }
        }
    );

    return response.data.data;
}

async function getAllBoards() {

    const query = `
    {
      boards {
        id
        name
      }
    }
    `;

    return await execute(query);
}

async function getBoardData(boardId){

    const query = `
    {
      boards(ids:${boardId}){

        id
        name

        items_page(limit:500){

          items{

            id
            name

            column_values{
              id
              text
            }

          }

        }

      }

    }
    `;

    return await execute(query);

}

module.exports = {
    getAllBoards,
    getBoardData
};