// let randomNumber =Math.random()*100
// randomNumber=Math.ceil(randomNumber)
// function Guessthenumber(){
//     let currentValue=document.getElementById("user_input").value
//     currentValue=parseInt(currentValue)
//     if(currentValue==randomNumber){
//         document.getElementById("message").textContent="🎉 Wow! You nailed it! That’s the correct number. Great job!"
//     }else if(currentValue>randomNumber){
//          document.getElementById("message").textContent="📈 That’s a bit too high. Try a smaller number!"
//     }else if(currentValue<randomNumber){
//           document.getElementById("message").textContent="📉 That’s a little low. Give a higher number a shot!"
//     }else{
//         document.getElementById("message").textContent="Please enter a valid input"
//     }

// }

let randomNumber = Math.ceil(Math.random() * 100);

function Guessthenumber() {
    let currentValue = document.getElementById("user_input").value;
    currentValue = parseInt(currentValue);
    let messageEl = document.getElementById("message");

    if (isNaN(currentValue)) {
        messageEl.textContent = "⚠️ Please enter a valid number!";
        messageEl.style.color = "red";
        return;
    }

    if (currentValue === randomNumber) {
        messageEl.textContent = "🎉 Wow! You nailed it! That’s the correct number. Great job!";
        messageEl.style.color = "green";
        document.getElementById("user_input").value = ""; // clear input
        // Optional: reset game
        setTimeout(() => {
            alert("Game restarting... New number generated!");
            randomNumber = Math.ceil(Math.random() * 100);
            messageEl.textContent = "";
        }, 2000);
    } 
    else if (currentValue > randomNumber) {
        messageEl.textContent = "📉 That’s a bit too high. Try a smaller number!";
        messageEl.style.color = "orange";
    } 
    else if (currentValue < randomNumber) {
        messageEl.textContent = "📈 That’s a little low. Give a higher number a shot!";
        messageEl.style.color = "blue";
    }
}
