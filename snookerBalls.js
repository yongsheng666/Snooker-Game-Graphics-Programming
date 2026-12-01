// Name: Chia Yong Sheng
// UOL Id: 240661922
// Module code and name: CM2030 Graphics programming
// Date: 30/12/2024
// description: file with class snookerballs to create and draw the balls layout







function SnookerBalls() {
  this.snookerballs = {
    red: [],
    colors: [],
  };
  this.foul = false;
  let won = false;
  this.foulMessage = "";
  let consecColor = 0;
  this.redBallIn = false;
  let ballCollided;

  // check for the color blind mode
  this.colormode = false;

  // to check for the first ball hit by the cue ball
  let firstball = true;

  // mode choosen for how the balls are to be displayed
  this.mode;

  // location of the colored balls
  this.coloredBalls = {
    blue: {x: 600, y: 310 - 800 / 72, value: 5},
    black: {x: 930, y: 310 - 800 / 72, value: 7},
    green: {x: 360, y: 250 + 370 / 3, value: 3},
    pink: {x: 780, y: 310 - 800 / 72, value: 6},
    yellow: {x: 360, y: 100 + 370 / 3, value: 2},
    brown: {x: 360, y: 310 - 800 / 72, value: 4},

  };

  // color blind balls list location
  this.colorblindBalls = {
    blue: {x: 600, y: 310 - 800 / 72, value: 5},
    black: {x: 930, y: 310 - 800 / 72, value: 7},
    tomato : {x: 360, y: 310 - 800 / 72, value: 4},
    pink: {x: 780, y: 310 - 800 / 72, value: 6},
    cyan: {x: 360, y: 250 + 370 / 3, value: 3},
    yellow: {x: 360, y: 100 + 370 / 3, value: 2},
  };
  
  
  // update mode choosen by user and displays it
  this.setMode = (mode) => {
    this.mode = mode;
    createBalls(mode);
  };


  // creates a ball and adds it to the balls array
  // and adds it to the world engine 
  const createBall = (x, y, colors, value) => {
    let ball = new snookBall(x, y, colors, value);
    if(this.colormode != true){
      this.snookerballs[colors == "red" ? "red" : "colors"].push(ball);
    }
    else{
      this.snookerballs[colors == "orange" ? "red" : "colors"].push(ball);
    }
    World.add(engine.world, [ball.object]);
  };
  

  // creates the balls with positions based on the mode
  const createBalls = (mode) => {

    // make balls awake to pevent overlap
    // on the modes that have random placement
    let balllist;
    let tempcolor;
    // checking if color blind mode is enables
    // if it is change the list of colored balls used 
    // and change the red balls color
    if(this.colormode === true){
      // setting with list to use
      balllist = this.colorblindBalls;
      tempcolor = "orange";
    }
    else{
      balllist = this.coloredBalls;
      tempcolor = "red";
    }
      // if mode selected is 1 
      // display the balls normally behind the pink ball
      switch (mode) {
          case "1":
            // to get the x,y coords for the red ball to be behind
            let initialX, initialY;

            for (colors in balllist) {
                createBall(balllist[colors]["x"], balllist[colors]["y"], colors, balllist[colors]["value"]);

                // only get x and y values of pink as the red balls position is behind it 
                if (colors =="pink") {
                    // get starting x value for the red balls pattern
                    initialX = balllist[colors]["x"] + 5;

                    // get starting y value for the red balls pattern
                    initialY = balllist[colors]["y"] + 5;
                }
            }
            // set radius of balls
            const radius = 400 / 72;
            // distance between each ball
            let gap = 4;
            // creates the pyramid pattern for the red ball
            for (var i = 0; i < 6; i++) {

                // new y position of balls
                let posY = initialY - i * radius;
                for (var x = 0; x < i; x++) {
                    createBall(initialX + i * (radius + gap), posY + 2 * x * radius, tempcolor, 1);
                }
            }
            break;
          // if user selected 2 
          case "2":
            // loop through the number of red balls to draw them
            for (let b = 0; b < 15; b++) {
                // create the red balls
                createBall(random(250, 950), random(150, 400), tempcolor, b);
                // make red balls awake to prevent overlap
                Sleep.set(this.snookerballs["red"][b]["object"], false);
            }
            // loop through the colored balls list to draw them
            for (var b = 0; b < Object.keys(balllist).length; b++) {
                // create the colored balls
                let colors = Object.keys(balllist)[b];
                createBall(balllist[colors]["x"], balllist[colors]["y"], colors, balllist[colors]["value"]);
            }
            break;
          // if user selected 3
          case "3":
              // make aballs awake to prevent overlap
              for (let b = 0; b < 15; b++) {
              // randomly place the red balls
                  createBall(random(250, 950), random(150, 400), tempcolor, 1);
                  Sleep.set(this.snookerballs["red"][b]["object"], false);
              }
              for (var b = 0; b < Object.keys(balllist).length; b++) {
                  let colors = Object.keys(balllist)[b];
                  // randomly place the colored balls
                  createBall(random(250, 950), random(150, 400), colors, balllist[colors]["value"]);
                  Sleep.set(this.snookerballs["colors"][b]["object"], false);
              }
        }
    };


  // changes the ball sleep state 
  // to prevent overlapping
  this.setBallsSleep = (asleep) => {
    for (type in this.snookerballs) {
      for (ball of this.snookerballs[type]) {
        Sleep.set(ball.object, asleep);
      }
    }
  };
    

  // draws all balls in the ball object
  this.drawBalls = () => {
    for (balltype in this.snookerballs) {
      for (ball of this.snookerballs[balltype]) {
        push();
        fill(ball.color);
        noStroke();
        // call the helper function to draw the balls
        hp.drawVertices(ball.object.vertices);
        pop();
      }
    }
  };


  // checks for any balls in the hole
  this.checkBall = () => {
    // loops through the balls to check if its in board
    for (balltype in this.snookerballs) {
      // loop through ball type
      for (ball of this.snookerballs[balltype]) {
        // check the position of the ball
        if (ball.object.position.y <= 106 || ball.object.position.y >= 494) {
          // if ball is a red ball
          if (ball.color == "red") {
            // set redball in to true
            this.redBallIn = true;
            // if its red remove it from the array
            deleteBall(this.snookerballs.red, this.snookerballs.red.indexOf(ball));
            // if its not a red ball
          } else {
            // removes the  ball from the object
            deleteBall(this.snookerballs.colors, this.snookerballs.colors.indexOf(ball));
            // count number of colored ball scored in a turn
            consecColor++;
            // if 2 or more call foul
            if (consecColor >= 2) {
              // set foul message
              this.foul = true;
              this.foulMessage = "Two Consecutive Colored balls fell";
            }
            // add the ball back to the list if there are still red balls on the board
            if (this.snookerballs.red.length != 0) {
              createBall(this.coloredBalls[ball.color].x, this.coloredBalls[ball.color].y, ball.color, ball.value);
            }
            // check if any balls left 
            // if no balls left user has won 
            if (this.snookerballs.red.length == 0 && this.snookerballs.colors.length == 0) {
              won = true;
            }
            this.redBallIn = false;
          }
          // if no foul add the ball value scored
          scoreBoard.increaseScore(this.foul ? 0 : ball.value);
        }
      }
    }
  };

    
  const deleteBall = (array, index) => {
    // removes ball from the world
    console.log(array,index);
    World.remove(engine.world, [array[index].object]);
    // removes ball from the array
    array.splice(index, 1);
  };

  // detects collision for the white ball
  this.detectCollision = (cue) => {
    for (balltype in this.snookerballs) {
      for (ball of this.snookerballs[balltype]) {
        if (Collisions.collides(cue, ball.object)) {
          // check which type of ball is hit by the cue ball
          if (ball.color == "red") {
            redBallCollided();
          } else {
            coloredBallsCollided(ball.color);
          }
        }
      }
    }
    
  };
  
    // code that runs if a red ball is hit
    const redBallCollided = () => {
      // checks if foul or no foul
      if ((this.redBallIn || ballCollided == "colors") && !this.foul) {
        this.foul = true;
        // show foul message
        this.foulMessage = "Red ball Hit";
        // minus score as its a foul hit
        scoreBoard.increaseScore(-5);
      }
      // check if its the first ball hit by the cue ball for that turn
      if(firstball == true){
        console.log("red ball hit");
        firstball = false;
      }
      this.redBallIn = false;
      ballCollided = "red";
    };


    // code that runs if a colored ball is hit
    const coloredBallsCollided = (color) => {
      // checks if foul or no foul
      if (!this.redBallIn && this.snookerballs.red.length != 0 && !this.foul) {
        this.foul = true;
        // show foul message
        this.foulMessage = "Coloured ball Hit";
        // minus score as its a foul hit
        scoreBoard.increaseScore(-5);
      }
      // check if its the first ball hit by the cue ball for that turn
      if(firstball == true){
        console.log(color,"ball hit");
        firstball = false;
      }
      this.redBallIn = false;
      ballCollided = "colors";
    };


  // starts a new turn by resetting to the default variables given
  this.newTurn = () => {
    firstball = true;
    this.foul = false;
    // remove foul message
    this.foulMessage = "";
    ballCollided = "";
    consecColor = 0;
    this.setBallsSleep(true);
  };
  

  this.drawFoul = () => {
    // display the foul and make it red if there is 
    push();
    textSize(28);
    // color of text
    stroke(this.foul ? "red" : "white");
    fill(this.foul ? "red" : "white");
    // gives the foul message
    text("Foul: " + this.foulMessage, 480, 650);
    pop();
  };


  // checks for a win and displays if player cleared the board
  this.checkWin = () => {
    if (won) {
      push();
      textSize(40);
      stroke(won ? "green" : 0);
      fill(won ? "green" : 0);
      text("You Win!", 400, 700);
      pop();
      setTimeout(() => {
        noLoop();
      }, 1000);
    }
  };

}


// function to create ball
function snookBall(x, y, color, value) {
    // return an object with matter js body, ball's color, value
    return {
      object: Bodies.circle(x, y, 400 / 72, {
        isSleeping: true,
        // disables mouse interaction with the red and colored balls
        restitution: 0.9,
        friction: 0.7,
      }),
      color: color,
      value: value,
    };
  }
  
  