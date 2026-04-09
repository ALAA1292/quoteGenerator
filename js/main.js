var bulb = document.getElementById('bulb');


var quotes = [`<p class="quote">“Be yourself; everyone else is already taken.”</p>
             <p class="author ">― Oscar Wilde</p>`,
    `<p class="quote ">“Be the change that you wish to see in the world.”</p>
             <p class="author">― Mahatma Gandhi</p>`,
    `<p class="quote ">“Darkness cannot drive out darkness: only light can do that. Hate cannot drive out hate: only love can do that.”</p>
             <p class="author">― Martin Luther King Jr</p>`,
    `<p class="quote ">“Live as if you were to die tomorrow. Learn as if you were to live forever.”</p>
             <p class="author">― Mahatma Gandhi</p>`,
    `<p class="quote ">“I have not failed. I've just found 10,000 ways that won't work.”</p>
             <p class="author">― Thomas A. Edison</p>`,
    `<p class="quote ">“Whenever you find yourself on the side of the majority, it is time to reform (or pause and reflect).”</p>
             <p class="author">― Mark Twain</p>`,
    `<p class="quote ">“Knowing yourself is the beginning of all wisdom.”</p>
             <p class="author">― Aristotle</p>`,
    `<p class="quote ">“The only true wisdom is in knowing you know nothing.”</p>
             <p class="author">― Socrates</p>`,
    `<p class="quote ">“True happiness cannot be expressed through tears; it is a profound state of tranquility that requires no words and lacks the desire for chatter.“</p>
             <p class="author">― Dr. Mostafa Mahmoud</p>`,
    `<p class="quote ">“Count your age by friends, not years. Count your life by smiles, not tears.”</p>
             <p class="author">― John Lennon</p>`

];

var x = -1;     //to check the last array item with the first in the new cycle
var y = -1;     //to double check the case of not repeated quotes
var randomArr = [];

function generateQuote() {

    var randomN = Math.floor(Math.random() * quotes.length);    //generate a random number between 0 and 9

    while (randomArr.includes(randomN) || y == randomN) {            //check if the random number is already in the array
        randomN = Math.floor(Math.random() * quotes.length);    //generate a new random number if it is already in the array

        if (randomArr.length == quotes.length) {           // if the array has 10 elements, reset it
            x = randomArr[randomArr.length - 1];  // store the last random number in x 

            randomArr = [];
            console.log(`x = ${x}`);
           while (x == randomN) {        //if we use if it could generate the same number as we excute if for one time that is why i used while
                randomN = Math.floor(Math.random() * quotes.length);    //generate a new random number if the last random equals to 
                // the first random in the new cycle to prevent repeated quotes

            }

        }

    }
    y = randomN;
                console.log(`y = ${y}`);

    randomArr.push(randomN);       // add the new random number to the array
    console.log(randomArr);

    document.getElementById("Quote").innerHTML = quotes[randomN];
}

function light() {
    bulb.classList.add('on');

}
