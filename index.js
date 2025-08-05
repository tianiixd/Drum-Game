function makeSound(key) {
  switch (key) {
    case "w":
      var tom1 = new Audio("sounds/tom-1.mp3");
      tom1.play();
      break;
    case "a":
      var tom2 = new Audio("sounds/tom-2.mp3");
      tom2.play();
      break;
    case "s":
      var tom3 = new Audio("sounds/tom-3.mp3");
      tom3.play();
      break;
    case "d":
      var tom4 = new Audio("sounds/tom-4.mp3");
      tom4.play();
      break;
    case "j":
      var snare = new Audio("sounds/snare.mp3");
      snare.play();
      break;
    case "k":
      var crash = new Audio("sounds/crash.mp3");
      crash.play();
      break;
    case "l":
      var kick = new Audio("sounds/kick-bass.mp3");
      kick.play();
      break;
    default:
      console.log(key);
  }
}

function buttonAnimation(currentKey) {
  const activeButton = document.querySelector("." + currentKey);
  activeButton.classList.add("pressed");
  setTimeout(function () {
    activeButton.classList.remove("pressed");
  }, 100);
}

// Detecting button mouse click press
var numberofDrumButtons = document.querySelectorAll(".drum").length;
for (var i = 0; i < numberofDrumButtons; i++) {
  document.querySelectorAll(".drum")[i].addEventListener("click", function () {
    var currentButton = this.textContent;

    makeSound(currentButton);
    buttonAnimation(currentButton);
  });
}
// Detecting keyboard press
document.addEventListener("keydown", function (event) {
  makeSound(event.key.toLowerCase());
  buttonAnimation(event.key.toLowerCase());
});

document.querySelector("h1").addEventListener("click", function () {
  var currentText = this.textContent;
  if (currentText === "Drum 🥁 Kit") {
    this.textContent = "You Rock! 🤘";
  } else {
    this.textContent = "Drum 🥁 Kit";
  }
});

//  document.addEventListener("keydown", function(event){
//    var currentKey = event.key.toLowerCase();
//  });

//   switch (currentKey) {
//     case "w":
//       var tom1 = new Audio("sounds/tom-1.mp3");
//       tom1.play();
//       break;
//     case "a":
//       var tom2 = new Audio("sounds/tom-2.mp3");
//       tom2.play();
//       break;
//     case "s":
//       var tom3 = new Audio("sounds/tom-3.mp3");
//       tom3.play();
//       break;
//     case "d":
//       var tom4 = new Audio("sounds/tom-4.mp3");
//       tom4.play();
//       break;
//     case "j":
//       var snare = new Audio("sounds/snare.mp3");
//       snare.play();
//       break;
//     case "k":
//       var crash = new Audio("sounds/crash.mp3");
//       crash.play();
//       break;
//     case "l":
//       var kick = new Audio("sounds/kick-bass.mp3");
//       kick.play();
//       break;
//     default:
//       console.log(currentButton);
//   }
// });

// for (var i = 0; i < document.querySelectorAll(".drum").length; i++) {
//   document.querySelectorAll(".drum")[i].addEventListener("click", function () {
//     Swal.fire({
//       title: "Click the button!",
//       text: "You clicked a button!",
//       icon: "info",
//       confirmButtonText: "OK",
//       showCloseButton: true,
//       allowOutsideClick: false,
//       // cancelButtonText: "Cancel",
//       // showCancelButton: true,
//     });
//   });
// }

// document.querySelectorAll(".drum").forEach(function (drumButton) {
//   drumButton.addEventListener("click", function () {
//     alert("Button clicked!");
//   });
// });

// for (var i = 0; i < numberofDrumButtons; i++) {
//   document.querySelectorAll(".drum")[i].addEventListener("click", showAlert);
// }

// function showAlert() {
//   Swal.fire({
//     title: "Click the button!",
//     text: "You clicked a button!",
//     icon: "info",
//     confirmButtonText: "OK",
//     showCloseButton: true,
//     allowOutsideClick: false,
//   });

// var numberofDrumButtons = document.querySelectorAll(".drum").length;
// for (var i = 0; i < numberofDrumButtons; i++) {
//   document.querySelectorAll(".drum")[i].addEventListener("click", function () {
//     var currentButtonColor = this.style.color;
//     if (currentButtonColor === "rgb(218, 4, 99)") {
//       this.style.color = "#dbedf3";
//     } else {
//       this.style.color = "#da0463";
//     }
//   });
// }
