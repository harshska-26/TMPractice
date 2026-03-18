const fs = require("fs")

const ReadJSON = (filepath) => {
    try{
        const Readfile = fs.readFileSync(filepath);
        const ParsedData = JSON.parse(Readfile);
        return ParsedData;
    }catch(error){
        console.log(`Error:${error}`)
    }
}

const WriteJSON = (filepath, data) => {
    try{
        fs.writeFileSync(filepath, JSON.stringify(data));
        return true;
    }catch(error){
        console.log(`Error: ${error}`)
        return false;
    }
}

module.exports = {ReadJSON, WriteJSON}