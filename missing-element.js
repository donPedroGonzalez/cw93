var firstPart, secondPart, missingElement;
window.onload = onPageLoad();

function onPageLoad()
{   
    document.getElementById("button").disabled = true;
    var reloadButton = document.getElementById("reloadPage");
    reloadButton.addEventListener("click", clearForm);

    var exerciceBody = document.getElementById("exercice-wrapper");
    firstPart = [ "À la SNCF : trains, quais, perturbations", "Mon TGV pour Marseille a été ", "Le train à destination de Lyon partira de ", "Pour aller à Bordeaux, il faut prendre une ", "J'ai réservé une place en ", "Mesdames et messieurs, le train numéro 8542 a un ", "Madame, votre billet, s'il vous plaît, je suis le ", "Demain, il y aura ", "À cause des ", "Pour un trajet économique Paris-Nantes, je préfère prendre un ", "Votre train étant annulé, un ", "Le wagon-bar se trouve en ", "Mon train est " ];
    secondPart = [ "Uzupełnij brakujący element", " à cause d'un incident technique.", " numéro 12, voie B.", " à Saint-Pierre-des-Corps.", " , c'est plus confortable pour les longs trajets.", " de quarante minutes.", " .", " à la SNCF, vérifiez bien vos horaires.", " , la circulation des trains est fortement perturbée.", " .", " vous emmènera jusqu'à Tours en autocar.", " numéro 14, au milieu du train.", " de vingt minutes, je vais rater ma correspondance !" ];
    missingElement = [ "SNCF", "supprimé", "quai", "correspondance", "première classe", "retard", "contrôleur", "une grève", "intempéries", "Ouigo", "train de remplacement", "voiture", "retardé" ];
    hints = [ "nan", "odwołany (imiesłów bierny)", "peron (rzecz., z rodzajnikiem)", "przesiadka (rzecz., z rodzajnikiem)", "pierwsza klasa (wyrażenie)", "opóźnienie (rzecz., z rodzajnikiem)", "konduktor (rzecz., z rodzajnikiem)", "strajk (rzecz. z rodzajnikiem nieokreślonym)", "złe warunki atmosferyczne (rzecz., l. mn.)", "tani pociąg dużych prędkości SNCF", "pociąg zastępczy (wyrażenie)", "wagon (rzecz., z rodzajnikiem)", "opóźniony (imiesłów bierny)" ];

    var myForm = document.createElement("form");
    myForm.setAttribute("id", "myExercice"); 
    document.getElementById("premiere-consigne").innerText = firstPart[0];
    document.getElementById("deuxieme-consigne").innerText = secondPart[0];
    document.getElementById("footer-cat-info").innerText = missingElement[0];
    
    var newItemLabel1,newItemLabel2, newItemInput;

    for(var i = 1; i < firstPart.length; i++)
    {
        newItemLabel1 = document.createElement("label");
        newItemLabel1.setAttribute("for", "item"+i);
        newItemLabel1.innerText = firstPart[i] + " ";
        newItemLabel2 = document.createElement("label");
        newItemLabel2.setAttribute("for", "item"+i);        
        //newItemLabel2.innerText = " " + secondPart[i] + " (" + hints[i] + ")";          
        newItemLabel2.innerText = "  " + secondPart[i] + "  ";
        newHintSubItem = document.createElement("span")
        newHintSubItem.innerText =  "(" + hints[i] + ")";
        newHintSubItem.setAttribute("style", "font-style: italic; font-size:12pt;")
        newItemInput = document.createElement("input");
        newItemInput.setAttribute("type", "text");        
        newItemInput.setAttribute("name", "item"+i);
        newItemInput.setAttribute("id", "item"+i);
        newItemInput.setAttribute("style", "min-width: 300px; font-family:'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; font-size:16pt;");
        var paragraph = document.createElement("p");
        paragraph.appendChild(newItemLabel1);
        paragraph.appendChild(newItemInput);
        paragraph.appendChild(newItemLabel2);
        paragraph.appendChild(newHintSubItem);
        paragraph.setAttribute("id", "par" + i);
        myForm.appendChild(paragraph);
    }
    exerciceBody.appendChild(myForm);

    // VIRTUAL KEYBOARD

    // Creating the virtual keyboard

    var inputs = document.getElementById("myExercice").getElementsByTagName("input");
    var keyb = document.getElementById("keyboard");    
    var keybKeys = keyb.getElementsByTagName("input");
    var exTitleWindow = document.getElementById("main-window-title");
    var keybReset = document.getElementById("reset-keyboard");
    var keybActivate = document.getElementById("activate-keyboard");
    keybReset.addEventListener("click", keyboardDeactivation);  
    keybActivate.addEventListener("click", keyboardReactivation);  

    for(var k=0; k < inputs.length; k++)
    {
        //var activateInput = keyboardActivation.bind(inputs[k]);
        // inputs[k].addEventListener("onclick", activateInput());
        inputs[k].addEventListener("click", keyboardActivation);
    }
    function keyboardActivation(e)
    {                
        var self = this;
        var lastLabelElement = this.parentNode.lastChild;
        /*keyb.style.display = "block";*/
        keyb.setAttribute("class", "");
        // keybReset.setAttribute("class", "");
        keybReset.disabled = false;
        // keyb.style.top = Number(e.clientY + -105) + "px";
        keyb.style.top = Number(lastLabelElement.getBoundingClientRect().top) + "px";
        // keyb.style.left = Number(e.clientX + 275) + "px";
        keyb.style.left = Number(lastLabelElement.getBoundingClientRect().right + 15) + "px";
        // keybReset.style.display = "grid";
        keybReset.addEventListener("click", keyboardDeactivation);  
        for(var m = 0; m < keybKeys.length; m++)
        {
            keybKeys[m].addEventListener("onclick", virtualKeyboard(m));
            function virtualKeyboard(m)
            {   
                keybKeys[m].onclick = function()
                {
                    self.value += this.value;
                }                    
            }  
        }
    }
    function keyboardDeactivation()
    {

        keyb.setAttribute("class", "hidden");
        // keybReset.setAttribute("class", "hidden");
        keybReset.disabled = true;
        // keybActivate.setAttribute("class", "grid");
        keybActivate.disabled = false;
        for(var k=0; k < inputs.length; k++)
        {
            inputs[k].removeEventListener("click", keyboardActivation);
        }            
    }  
    function keyboardReactivation()
    {
        for(var k=0; k < inputs.length; k++)
        {
            inputs[k].addEventListener("click", keyboardActivation);
            // keybActivate.setAttribute("class", "hidden");
            keybActivate.disabled = true;
            keybReset.disabled = false;
        }
    }  
        // CHECKING ANSWERS

    var answer, itemName, itemToCheck, formToCheck, myparagraph, resultWrapper;
    var correctNumber = 0;

    document.getElementById("button").onclick = function()
    {
        correctNumber = 0;
        for(var i = 1; i < firstPart.length; i++)
        {
            keyboardDeactivation();
            answer = missingElement[i];
            itemName = "item" + i;
            formToCheck = document.getElementById("myExercice");
            itemToCheck = formToCheck.elements[itemName].value;
            // removing old result content if present in case of second, third etc. check button click.
            var spans = document.getElementById("par"+i).getElementsByClassName("check-answer");
            for (var m = 0; m < spans.length; m++)
            {
                spans[m].parentNode.removeChild(spans[m]);            
            }
            if (itemToCheck !== missingElement[i])
            {            
                myparagraph = document.createElement("span");
                myparagraph.setAttribute("id", "answer"+i);
                myparagraph.setAttribute("style", "color:red;");
                myparagraph.setAttribute("class", "check-answer");
                myparagraph.innerText = " - La réponse correcte : " + missingElement[i];
                
                document.getElementById("par"+i).appendChild(myparagraph);
            }else
            {
                myparagraph = document.createElement("span");
                myparagraph.setAttribute("id", "answer"+i);
                myparagraph.setAttribute("style", "color:green;");
                myparagraph.setAttribute("class", "check-answer");
                myparagraph.innerText = " - C'est correct, félicitations !";
                document.getElementById("par"+i).appendChild(myparagraph);
                correctNumber++;
            }
            resultWrapper = document.getElementById("result-wrapper");
            resultWrapper.innerText = "Ton résultat : " + correctNumber + " / " + Number(firstPart.length-1);
            resultWrapper.setAttribute("style", "font-size: larger; color: dark-blue; text-shadow: 0px 0px 3px white;" )
        }
    }  
    // clear Button
    function clearForm()
    {
        keyboardReactivation();
        for(var i = 1; i < firstPart.length; i++)
        {
            formToClear = document.getElementById("myExercice");
            formToClear.reset();
            // removing old result content if present in case of second, third etc. check button click.
            var spans = document.getElementById("par"+i).getElementsByClassName("check-answer");
            for (var m = 0; m < spans.length; m++)
            {
                spans[m].parentNode.removeChild(spans[m]);            
            }
            document.getElementById("result-wrapper").innerText = "";
        }
        
    }
}

var inputToFill;
var filledIn;

// VERIRFICATION BUTTON ACTIVATION

window.onkeydown = function()
{
    for(var i = 1; i < firstPart.length; i++)
    {
        filledIn = true;
        itemName = "item" + i;
        formToCheck = document.getElementById("myExercice");
        itemToCheck = formToCheck.elements[itemName].value;
        if (!itemToCheck)
        {
            filledIn = false;
            break;
        }
    }
    if (filledIn === true)
    {
        document.getElementById("button").disabled = false;
    }
}


function clearForm()
{
    for(var i = 1; i < questions.length; i++)
    {
        formToClear = document.getElementById("myExercice");
        formToClear.reset();
        // removing old result content if present in case of second, third etc. check button click.
        var spans = document.getElementById("par"+i).getElementsByTagName("span");
        for (var m = 0; m < spans.length; m++)
        {
            spans[m].parentNode.removeChild(spans[m]);            
        }
        document.getElementById("result-wrapper").innerText = "";
    }
    
}