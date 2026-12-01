// Name: Chia Yong Sheng
// UOL Id: 240661922
// Module code and name: CM2030 Graphics programming
// Date: 30/12/2024
// description: Main code to start game and call functions fron the other classes




// initialization of the needed modules

// used for matter js world
let Engine = Matter.Engine;
const Render = Matter.Render;
let World = Matter.World;
let Bodies = Matter.Bodies;

// used for the cue ball 
let Body = Matter.Body;
let Constraints = Matter.Constraint;
let Mouse = Matter.Mouse;
let Collisions = Matter.Collision;
var MouseConstraint = Matter.MouseConstraint;
let Sleep = Matter.Sleeping;

let engine = Engine.create();
let gameStart = false;
let displayRules = false;
let canvas;


// importing and using classes from other files
let cueball = new CueBall();
let table = new SnookerTable();
var balls = new SnookerBalls();
var hp = new Helper();
var scoreBoard = new ScoreBoard();

// timer variables for the game timer
// change number to change how long the game runs
let minu = 15;
let sec = 0;


// a scoreboard function to calculate and show the scores the player got
function ScoreBoard() {
  // start with o for the score
  let scoring = 0;
  // adds the score
  this.increaseScore = (s) => {
    // adding based on the value of the ball potted
    scoring += s;
  };

  // shows the scoreboard
  this.showScore = () => {
    push();
    textSize(24);
    fill("black");
    stroke("black");
    text("Score: " + scoring, 1050, 400);
    pop();
  };
}

// function to start the code
function setup() {
    // creating the canvas where the board will be drawn
    canvas = createCanvas(1300, 800);
    angleMode(DEGREES);
    // set background color to white
    background(0);
    // create the table and cushionssetupMouseInteraction
    table.createCushions();

    // start the mouse interaction
    hp.CreateMouseInteraction();
  }


// helper function for the different functions
function Helper() {
    // function to draw the different objects in the game
    this.drawVertices = (vert) => {
        beginShape();
        // loop through to deaw object verices
        for (let x = 0; x < vert.length; x++) {
        vertex(vert[x].x, vert[x].y);
        }
        endShape(CLOSE);
    };

    this.CreateMouseInteraction = () => {
        // creates the mouse interaction with the cue ball
        const mouse = Mouse.create(canvas.elt);
        const mouseParam = {
        mouse: mouse,
        Constraints: { stiffness: 0.06 },
        };
        mouseConstraint = MouseConstraint.create(engine, mouseParam);

        // Only enable interaction within cue ball
        mouseConstraint.mouse.pixelRatio = pixelDensity();
        mouseConstraint.collisionFilter.mask = 0x0001;
        World.add(engine.world, mouseConstraint);
    };
}
  


function draw() {

  // set back ground color
  background(255);
  Engine.update(engine);
  // turn off y gravity so balls dont fall
  engine.gravity.y = 0;
  // draw the table
  table.draw();
  // display title of game
  push();
  textSize(36);
  fill("black");
  stroke(255);
  text("SNOOKER GAME", 450, 50);
  pop();

  // to display the timer
  drawTimer();


  // display current mode if its colorblind 
  push();
  fill("black");
  textSize(14);
  text("color blind mode: " + balls.colormode, 25, 120);
  pop();


  // if true show the rules of the game
  if (displayRules) {
    push()
    // setting the text size
    textSize(20);
    // setting text color 
    fill("black");
    stroke(255);
    // displaying the different rules
    text('Rules of Snooker:', 200, 680);
    text('1. The game is played with 15 red balls, 6 colored balls, and a white cue ball.', 200, 700);
    text('2. Player aims to pot red and colored balls, aiming for the highest score.', 200, 720);
    text('3. A player must pot a red ball followed by a color ball, and then another red.', 200, 740);
    text('4. The game ends when all balls have been potted.', 200, 760);
    pop()
  }
    
  // check if user has seleted a game mode
  // if no mode choosen ask user to choose one
  if (!balls.mode) {
    push();
    textSize(25);
    fill("black");
    // display the options a user can make 
    // and what to press
    text('Select Mode with key press: "1" for normal, "2" for random red balls, "3" for all balls random \n "4" for color blind mode, "5" for snooker rules', 200, 600);
    pop();
  }
  // if mode choosen 
  // see if game start
  else {
    // hide rules if the game started
    displayRules = false;
    textSize(14);
    fill("black");
    // show the mode chosen
    text("mode chosen: " + balls.mode, 25, 100);

    // draw the ball based on the gamem mode
    balls.drawBalls();
    // display the scoreboard
    scoreBoard.showScore();

    if (!gameStart) {
      textSize(24);
      stroke(255);
      // if cue ball not on board
      // display text on how to start 
      text("Click anywhere on the D line to place the white ball", 200, 600);
    }
    // if the game start 
    else {
      // start the game timer countdown
      startTimer();

      push();
      textSize(24);
      // display text telling the user
      // restart game text
      fill("black");
      text("press r to restart the game", 200, 600);
      pop();

      // draw the cue ball
      cueball.draw();

      // if the cue ball has no constrain but still on field
      if (cueball.inField() && !cueball.isCueConstrained) {
        cueball.drawing = false;
        // draw the foul text
        balls.drawFoul();
        // detection and collision for the table 

        // and the balls
        table.detectCollision(cueball.Cueball);
        balls.detectCollision(cueball.Cueball);

        // detect if any of the balls fall
        balls.checkBall();

        // check possible win conditions
        balls.checkWin();
        // if the cueball is not moving
        if (cueball.CueMoving()) {
          // set up the constraint
          cueball.CreateConstraint(cueball.Cueball.position.x, cueball.Cueball.position.y);
          // reset all the ball properties
          balls.newTurn();
        }
        // if the cueball is not in field and its moving ie. not constrained
      } else if (!cueball.isCueConstrained) {
        // decrease the score by 4 since its a foul
        scoreBoard.increaseScore(-4);
        // remove both the ball and the cueball
        World.remove(engine.world, [cueball.Cueball, cueball.CueballConstraint]);
        // gameStart false so the player can place the cueball anywhere in the D line
        gameStart = false;
      } else if(!cueball.inField()) {
        // if cue ball is out of the table 
        // let player place cue ball again
        gameStart = false;

      }
    }
  }
}


function keyPressed() {
    // if the game not started yet then the player can change mode
    if (!gameStart && !balls.mode) {
      if (key === "1") {
        // 1 for normal mode
        balls.setMode("1");
      }
      if (key === "2") {
        // 2 for random red balls 
        balls.setMode("2");
      }
      if (key === "3") {
        // 3 for all balls random location
        balls.setMode("3");
      }
      if (key === "4") {
        // setting to toggle colorblind mode 
        if(balls.colormode === true){
          balls.colormode = false;
        }
        else{
          balls.colormode = true;
        }
      }
      
    }
    // user can press r to restart the game by
    // reloading the window
      if (key === "r") {
        // restart game
        window.location.reload();
      }
      if (key === "5") {
        // shows the rules on the screen
        displayRules = true;
      }
      if (key === "c") {
        // toggle drawing of the cue stick
        if(cueball.drawing === true){
          cueball.drawing = false;
        }
        else{
        cueball.drawing = true;
        }
      }
  
    
}

// function to check if mouse is released 
function mouseReleased() {
  // if the game hasn't started but a mode has been selected, the user can place a whiteball
  if (!gameStart && balls.mode) {
    // defines the Dline area that the cueball can be placed
    if (dist(mouseX, mouseY, 350, 175 + 370 / 3) < 75 && mouseX < 350) {
      // starts the game
      gameStart = true;
      // draws the cueball and the constraint based on the mouse position
      cueball.CreateCueBall(mouseX, mouseY);
      cueball.CreateConstraint(mouseX, mouseY);
      balls.setBallsSleep(true);
    }
  } else if (gameStart) {
    // if the game has started and the mode has been selected then remove the constraint
    cueball.deleteConstraint(cueball.CueballConstraint);
    // make the balls awake so they can move around
    balls.setBallsSleep(false);
  }
}
  
// function to star the 15 min timer
function startTimer(){
  // runs function every sec
  if (frameCount % 60 == 0) {
    if (minu == 0 && sec == 0) {
      minu = 0;
      sec = 0;
      // end loop when timer is over
      noLoop();
    } else if (sec == 0) {
      minu -= 1;
      sec = 60;
    }
    sec -= 1;
  }
};


// draws timer
function drawTimer(){
  push();
  textSize(18);
  fill("black");
  stroke(255);
  if (minu + sec != 0) {
    text(`Time left: ${minu < 10 ? "0" + minu : minu}:${sec < 10 ? "0" + sec : sec}`, 1050, 200);
  } else {
    text("TIME'S UP!", 1050, 200);
  }
  pop();
};





// ----------------------------------------------------COMMENTARY ---------------------------------------------------------------
// I created this snooker game to have the same design as the image given in the assignment.
// For the table i used normal p5 methods to create it and used matter js to create the table cushion and the ball to be able to simulate the bounce and friction.
// I was able to draw a cue stick with keyboard press but was not able to use it to hit the ball. 
// To place and shoot the cue ball a mouse interaction is used to move it to collide with the other balls. 
// To make the ball move a constraint is created on the cue ball and is removed when the mouse is released. 
// There is realistic collision made and collision detection can be seen in the console where it shows what the first ball that was hit by the cue ball and //
// the cushion will light up when its hit by the cueball. If the cue ball is potted the user will be able to place the cue ball in the 'D' zone of the board and continue the game.

// To make the game objects i used Object oriented programming to create the balls and the table 
// To check if the ball is pocketed i compared the y values of the ball to see if it overlaps. There is also a point system and a foul system for any foul moves a player makes. 
// Foul moves are based on the collision detection of the cue ball to see if it hit a colored ball before it pots a red ball.

// For the extensions, I made a timer for the game that counts down from 15 minutes. if the timer ends before the player pots all the balls he will have to restart the game.
// I also created a score board function to keep track of the points gathered or deducted from any foul shots and the points can also go into the negitives.
// I made a unique extension for people who are colorblind to help them to see better when they are playing the game, where there is a key of '4' to on or off the mode, 
// selected before choosing the board type where some of the ball are in a different color like the red becoming orange.
// I also made a help option to let new players know the rules of the game and how to play it.