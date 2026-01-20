let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissor = document.getElementById("scissor");
let userScore = 0;
let computerScore = 0;
let result;
let emojis;
function randomoption(){
    let opt = ["rock","paper","scissor"];
    let comp = opt[Math.floor(Math.random()*3)]
    return comp
    
}


///////////////////// ROCK
    rock.addEventListener("click",(event)=>{
    let user = event.target.innerText.trim().toLowerCase(); //scissor
    let comp = randomoption(); //rock
    console.log(user);
    console.log(comp);
    
    if(comp === "paper" && user === "rock"){
        result = "Computer win!🎉";
        computerScore++;
    }
    else if(comp === 'rock'  && user === 'scissor'){
        result = "Computer win!🎉";
        computerScore++;
    }
    else if(user === "rock" && comp === "rock"){
        result = "It's a tie 🤝";
    }
    else{
        result = "You win!🎉";
        userScore++;
    }
    document.getElementById("emojis").textContent = `You choose ${user} and computer choose ${comp}`;
    document.getElementById('result').innerHTML = result;
    document.getElementById("score").innerHTML = `Score You - ${userScore} Computer - ${computerScore}`;
    });
      

    ///////////////////////     SCISSOR WIN 
    scissor.addEventListener("click",(event)=>{
    user = event.target.innerText.trim().toLowerCase();
    let comp = randomoption().toLowerCase();
    console.log(user);
    console.log(comp);


    if(comp === "scissor" && user === "paper"){
        result = "Computer wins!🎉 ";
        computerScore++;
    }
    else if(comp === "rock" && user === "scissor"){
        result = "Computer wins!🎉 ";
        computerScore++;
    }
    else if(user === "scissor" && comp === "scissor"){
        result = "It's a tie 🤝";
    }
    else{
        result = "You win!🎉";
        userScore++;
    }
    document.getElementById("emojis").textContent = `You choose ${user} and computer choose ${comp}`;
    document.getElementById('result').innerHTML = result;
    document.getElementById("score").innerHTML = `Score You - ${userScore} Computer - ${computerScore}`;

    });


    ////////////////////   PAPER WIN
    paper.addEventListener("click",(event)=>{
    user = event.target.innerText.trim().toLowerCase();
    let comp = randomoption().toLowerCase();
    console.log(comp);
    console.log(user);

    if(comp === "paper" && user === "rock"){
        result = "Computer wins!🎉 "
        computerScore++;
    }
    else if(comp === "scissor" && user === "paper"){
        result = "Computer wins!🎉 "
        computerScore++;
    }
    else if(user ==="paper" && comp === "paper"){
        result = "It's a tie 🤝";
    }
    else{
        result ="You win!🎉";
        userScore++;
    }
    document.getElementById("emojis").textContent = `You choose ${user} and computer choose ${comp}`;
    document.getElementById('result').innerHTML = result;
    document.getElementById("score").innerHTML = `Score You - ${userScore} Computer - ${computerScore}`;
    
    });



