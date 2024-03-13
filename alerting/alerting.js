
function alertingFunction() {
    var div = document.getElementById("alerting");

    div.style.display = 'block';
    
    allowClick();
    startTime = new Date();
}



function handleButtonClick(event){
    if (event.key === 'Enter') { // Si la touche appuyée est "Enter"
        // Appeler la fonction pour gérer le clic sur le bouton
    
        var div = document.getElementById("alerting");
        var endTime = new Date()
        var reactionTime = endTime - startTime;
        if (div.style.display == 'block') {
           div.style.display = 'none';
        } 
        console.log(reactionTime)
        disableClick()
    
        setTimeout(alertingFunction, Math.random()*3000+2000)
    
    }
    
    
}

function disableClick() {
    document.removeEventListener('keydown', handleButtonClick)
}

function allowClick() {
    document.addEventListener('keydown',handleButtonClick)
};
// Appeler la fonction toutes les 3 secondes


setTimeout(alertingFunction, Math.random()*3000+2000)