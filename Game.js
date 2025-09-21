function Game() {
    userInput = document.getElementById("user-input").value
    console.log(userInput)

    botInput = Math.floor((Math.random() * 100) % 3)
    console.log(botInput)

    if (userInput == botInput) {
        console.log("DRAW")
    } else if (userInput == 0 && botInput == 2) 
        {
        console.log("User Win")
    } else if (userInput == 2 && botInput == 1) 
        {
        console.log("User Win")
    } else if (userInput == 1 && botInput == 0) 
        {
        console.log("User Win")
    } else if (userInput == 0 && botInput == 1) 
        {
        console.log("Bot Win")
    } else if (userInput == 1 && botInput == 2) 
        {
        console.log("Bot Win")
    } else if (userInput == 2 && botInput == 0) 
        console.log("Bot Win")
}