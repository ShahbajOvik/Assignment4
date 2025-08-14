function onlyCharacter(str) {
    // You have to write your code here
    if (typeof str !== "string") {
        return "Invalid"
    }
    else {
        let newStr = str.trim();
        return newStr.toUpperCase();
    }

}
console.log("a  i     iid a");