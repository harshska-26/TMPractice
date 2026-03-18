
const ValidCharDetails = (x, y) => {
    Missingfields = [];

    x.map((eachItem) => {
        if(!y[eachItem]){
            Missingfields.items.push(eachItem)
        }
    })

    if(Missingfields.length > 0){
        return Missingfields;
    }
}

module.exports = {ValidCharDetails}