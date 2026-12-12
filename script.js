// ======== Carousel ======== //

const cardList = document.querySelectorAll(".carousel__card");
const nextButton = document.getElementById("next-button");
const prevButton = document.getElementById("prev-button");

let currentIndex = 0;

// current index with display block, others with display none

//each button(character name), changes the display;

const characterName = [
  "Luffy",
  "Zoro",
  "Sanji",
  "Nami",
  "Usopp",
  "Chopper",
  "Nico Robin",
  "Brook",
  "Franky",
  "Jinbe",
  "Going Merry",
  "Thousand Sunny",
];

function hideAllCards() {
  cardList.forEach((cardList) => (cardList.style.display = "none"));
}

hideAllCards();
cardList[currentIndex].style.display = "block";
//change the index when press next button - add event listener to nextButton
nextButton.addEventListener("click", displayNextItem);

//each time the button is clicked the index changes and the style display to block
function displayNextItem() {
  hideAllCards();
  if (currentIndex === cardList.length - 1) {
    currentIndex = 0;
    cardList[currentIndex].style.display = "block";
  } else {
    currentIndex++;
    cardList[currentIndex].style.display = "block";
  }
}

//add eventListener to prevbutton and

prevButton.addEventListener("click", displayPrevItem);
function displayPrevItem() {
  hideAllCards();
  if (currentIndex === 0) {
    currentIndex = cardList.length - 1;
    cardList[currentIndex].style.display = "block";
  } else {
    currentIndex--;
    cardList[currentIndex].style.display = "block";
  }
}

function createButtonEl(index) {
  const characterButtons = document.querySelector(".carousel__character-btns"); //
  const characterButton = document.createElement("button");
  characterButtons.appendChild(characterButton);
  characterButton.textContent = characterName[index];
  characterButton.addEventListener("click", () => {
    displayCharacter(index);
  });
}

characterName.forEach((character, index) => {
  createButtonEl(index);
});

function displayCharacter(index) {
  hideAllCards();
  cardList[index].style.display = "block";
}

// =================== GAME ===================== //

//create the image - object array
function createImageFrontBack(character) {
  // front and back
  const cardFrontBack = document.createElement("div");
  document.getElementById("cards-container").appendChild(cardFrontBack);
  cardFrontBack.classList.add("card-game__front-back");
  cardFrontBack.style.display = "none";

  //front
  const cardFront = document.createElement("div");
  const cardImageFront = document.createElement("div");
  const imageFront = document.createElement("img");

  cardFrontBack.appendChild(cardFront);
  cardFront.appendChild(cardImageFront);
  cardImageFront.appendChild(imageFront);
  cardFront.classList.add("card", "--front");
  cardImageFront.classList.add("card-image");
  imageFront.setAttribute("src", character.imageFront);

  //back
  const cardBack = document.createElement("div");
  const cardImageBack = document.createElement("div");
  const imageBack = document.createElement("img");

  cardFrontBack.appendChild(cardBack);
  cardBack.appendChild(cardImageBack);
  cardImageBack.appendChild(imageBack);
  cardBack.classList.add("card", "--back");
  cardImageBack.classList.add("card-image");
  imageBack.setAttribute("src", character.imageBack);
  console.log(cardFrontBack);
}

charactersArray.forEach((character) => {
  createImageFrontBack(character);
});

//shuffle array
function shuffle(arr) {
  // Create a shallow copy to prevent mutating the original array
  const shuffled = [...arr];

  for (let i = shuffled.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i
    const j = Math.floor(Math.random() * (i + 1));

    // Swap elements using destructuring assignment
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

const shuffledArray = shuffle(charactersArray);

// compare bounties

function compareBounty(index) {
  let sliced = shuffledArray.slice(round, round + 2);
  //two need to get display block - cardFrontBack

  if (index === 0) {
    if (sliced[0].bounty > sliced[1].bounty) {
      score++;
      alert(
        `well done, ${sliced[0].name}'s bounty is higher than ${sliced[1].name}'s!`,
      );
    } else {
      alert(
        `${sliced[0].name}'s bounty is NOT higher than ${sliced[1].name}'s!`,
      );
    }
  } else {
    if (sliced[1].bounty > sliced[0].bounty) {
      score++;
      alert(
        `well done, ${sliced[1].name}'s bounty is higher than ${sliced[0].name}'s!`,
      );
    } else {
      alert(
        `${sliced[1].name}'s bounty is NOT higher than ${sliced[0].name}'s!`,
      );
    }
  }
  round += 2;
  userScore.textContent = score;
}
// display image instead of character 1
// display only two images when inside the function compare bounty
// === Flip card === //

function flipCard() {
  if (cardFrontBack.classList.contains("--active")) {
    cardFrontBack.classList.remove("--active");
  } else {
    cardFrontBack.classList.add("--active");
  }
}
