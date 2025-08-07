

var quoteStor = [
    {
        quote: "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
        author: '― Albert Einstein',
    },
    {
        quote: "“Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.”",
        author: '― Bernard M. Baruch',
    },
    {
        quote: "“You only live once, but if you do it right, once is enough.”",
        author: '― Mae West',
    },
    {
        quote: "“Be the change that you wish to see in the world.”",
        author: '― Mahatma Gandhi',
    },
    {
        quote: "“Don’t walk in front of me… , I may not follow Don’t walk behind me… , I may not lead Walk beside me… just be my friend”",
        author: '― Albert Camus',
    },
    {
        quote: "“If you tell the truth, you don't have to remember anything.”",
        author: '― Mark Twain',
    },
    {
        quote: "“I've learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.”",
        author: '― Maya Angelou',
    },
    {
        quote: "“A friend is someone who knows all about you and still loves you.”",
        author: '― Elbert Hubbard',
    },
    {
        quote: "“To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.”",
        author: '― Ralph Waldo Emerson',
    },



];
var lastNamber = 0;



function quoteIngen() {
    var newNamber = 0;
    do {

        newNamber = Math.floor(Math.random() * quoteStor.length);


    } while (newNamber === lastNamber);
    lastNamber = newNamber;

    document.querySelector('#quote').textContent = `\"${quoteStor[newNamber].quote}\"`;
    document.querySelector('#quote-author').textContent = `--${quoteStor[newNamber].author}`;
};






// let previousNumber = null;

// function generateRandomNumber() {
//   let newNumber;
//   do {
//     newNumber = Math.floor(Math.random() * 100); // رقم من 0 إلى 99
//   } while (newNumber === previousNumber);

//   previousNumber = newNumber;
//   console.log("الرقم العشوائي:", newNumber);
//   return newNumber;
// }