// Name: Chia Yong Sheng
// UOL Id: 240661922
// Module code and name: CM2030 Graphics programming
// Date: 30/12/2024
// description: class for the snooker table shapes and the table cushions






function SnookerTable() {
  let tablecushions = [];

  // table width
  const snookerTableWidth = 800;
  // table length based of the formula
  const snookerTableLength = snookerTableWidth / 2;
  const boxWidth = (snookerTableWidth / 72) * 1.5;
  const cushionHeight = 8
  const cushionAngle = 0.05


  // create the table cushions as a trapezoid shape 
  this.createCushions = () => {
    // the location and size of the different cushions on the board
    tablecushions.push(Bodies.trapezoid(402, 105, snookerTableLength - boxWidth * 2 - 13, cushionHeight, -0.07, {isStatic: true, restitution: 1}));
    tablecushions.push(Bodies.trapezoid(800, 105, snookerTableLength - boxWidth * 2 - 10, cushionHeight, -cushionAngle, {isStatic: true, restitution: 1}));
    tablecushions.push(Bodies.trapezoid(205, 300, snookerTableLength - boxWidth * 2 + 9, cushionHeight, cushionAngle, {isStatic: true, angle: Math.PI / 2, restitution: 1}));
    tablecushions.push(Bodies.trapezoid(403, 495, snookerTableLength - boxWidth * 2 + 9, cushionHeight, cushionAngle, {isStatic: true, restitution: 1}));
    tablecushions.push(Bodies.trapezoid(797, 495, snookerTableLength - boxWidth * 2 + 12, cushionHeight, cushionAngle, {isStatic: true, restitution: 1}));
    tablecushions.push(Bodies.trapezoid(995, 300, snookerTableLength - boxWidth * 2 - 12, cushionHeight, -cushionAngle, {isStatic: true, angle: Math.PI / 2, restitution: 1}));


    // adds the cushions to the world
    for (cushion of tablecushions) {
      World.add(engine.world, [cushion]);
    }
  };

  // draw the basic table
  const drawPlayingField = () => {
    noStroke();
    // playing field
    fill("#4e8834");
    // draw the rect table
    rect(200, 100, snookerTableWidth, snookerTableLength);
  };


  // draw the edges of the table
  const drawRailing = () => {
    // edges of the table
    fill("#40230d");
    // left edge
    rect(185, 100, 15, snookerTableLength);
    // top edge
    rect(200, 85, snookerTableWidth, 15);
    
    // right edge
    rect(1000, 100, 15, snookerTableLength);

    // bottom edge
    rect(200, 500, snookerTableWidth, 15);

  };

  const drawYellowBoxes = () => {
    // box behind the holes like in the image given
    fill("#f1d74a");

    // top left yellow box
    rect(185, 85, 25, 25, 15, 0, 0, 0);

    // top mid yellow box
    rect(588, 85, 24, 15);

    // top right yellow box
    rect(990, 85, 25, 25, 0, 15, 0, 0);

    // bottom left yellow box
    rect(185, 490, 25, 25, 0, 0, 0, 15);

    // bottom mid yellow box
    rect(588, 500, 24, 15);

    // bottom right yellow box
    rect(990, 490, 25, 25, 0, 0, 15, 0);
  };
  
  // draw the holes on the table
  const drawHoles = () => {
    fill(0);

    // top left hole
    ellipse(205, 104, boxWidth);

    // top mid hole
    ellipse(600, 104, boxWidth);

    // top right hole
    ellipse(996, 104, boxWidth);

    // bottom left hole
    ellipse(205, 495, boxWidth);

    // bottom mid hole
    ellipse(600, 495, boxWidth);

    // bottom right hole
    ellipse(996, 495, boxWidth);
  };

  // draw the D on the table where the cue ball will be
  const drawDLine = () => {

    fill(255);
    stroke(255);
    // the straight line 
    line(200 + snookerTableWidth / 5, 100 + 15, 200 + snookerTableWidth / 5, snookerTableLength + 100 - 15);
    noFill();
    // the arc for the D
    arc(200 + snookerTableWidth / 5, 175 + 370 / 3, 150, 150, 90, 270);
  };

  
  // function to draw the cushions
  const drawCushions = (c) => {
    for (cushion of c) {
      push();
      noStroke();
      // changes the color between dark and light green, depending on visibility
      // different color based on cue ball hit
      fill(cushion.render.visible ? "#346219":"#69F319");
      // draw the box using the helper function
      hp.drawVertices(cushion.vertices);
      pop();
    }
  };
  

  // detect if the cue ball hits the cushions
  this.detectCollision = (cue) => {
    // changes the render of the cushion when colliding with the cue ball
    for (cushion of tablecushions){
      // if hit will change display of the cushion
      // else renain the same
        if(Collisions.collides(cue, cushion)){
          cushion.render.visible = false;
        }
        else{
          cushion.render.visible = true;
        }
    }
  }

  // call all the function that are need to draw the table
  this.draw = function () {
    drawPlayingField();
    drawRailing();
    drawYellowBoxes();
    drawHoles();
    drawDLine();
    drawCushions(tablecushions);
  };

}
  