// Name: Chia Yong Sheng
// UOL Id: 240661922
// Module code and name: CM2030 Graphics programming
// Date: 30/12/2024
// description: function to create cueball and cuestick and its constraints 





function CueBall() {
    
  this.Cueball;
  this.CueballConstraint;
  this.isCueConstrained = false;
  this.drawing = false;



  // creating the Cueball 
  this.CreateCueBall = (x, y) => {
    this.Cueball = Bodies.circle(x, y, 400 / 72, {friction: 0.8, restitution: 0.86});
    Body.setMass(this.Cueball, this.Cueball.mass *= 2)
    World.add(engine.world, [this.Cueball]);

  };

  // function to draw cue stick
  this.drawCueStick = () => {
    push();
    // get the cue ball pos
    let cueBallPos = this.Cueball.position;
    // Length of the cue stick
    let stickLength = 100; 

    // Angle towards the mouse
    let angle = Math.atan2(mouseY - cueBallPos.y, mouseX - cueBallPos.x); 

    // Draw the cue stick as a line from the cue ball
    stroke(0);
    strokeWeight(6);
    this.x = cueBallPos.x + Math.cos(angle) * stickLength;
    this.y = cueBallPos.y + Math.sin(angle) * stickLength;
    // cue stick drawn
    line(cueBallPos.x + Math.cos(angle) * stickLength, cueBallPos.y + Math.sin(angle) * stickLength, cueBallPos.x + Math.cos(angle) * 5, cueBallPos.y + Math.sin(angle) * 5);
    pop();
  };

  // creates the constraint
  this.CreateConstraint = (x, y) => {
    // constraint between point and cue ball
    this.CueballConstraint = Constraints.create({pointA: { x: x, y: y }, bodyB: this.Cueball, stiffness: 0.02, damping: 0.0002});
    this.isCueConstrained = true;
    // enables clicking when constraint is recreated
    document.getElementsByTagName("BODY")[0].style["pointer-events"] = "auto";
    // add the constraint to the world
    World.add(engine.world, [this.CueballConstraint]);
  };


  // delete the cueball constraint when mouse is released
  this.deleteConstraint = (delconstraint) => {
    setTimeout(() => {Body.setVelocity(this.Cueball, {x: setMaxVelocity(this.Cueball.velocity.x), y: setMaxVelocity(this.Cueball.velocity.y),});
      delconstraint.bodyB = null;
      delconstraint.pointA = { x: 0, y: 0 };
      this.isCueConstrained = false;
      // delete the selected constraint from the world
      World.remove(engine.world, [delconstraint]);
    }, 100);
    // disables clicking of any kind when there is no constraint
    document.getElementsByTagName("BODY")[0].style["pointer-events"] = "none";
  };


  // show cue constraints
  const drawConstraint = (Cueconstraint) => {
    push();
    var ConA = Cueconstraint.pointA;
    var posiA = { x: 0, y: 0 };
    if (Cueconstraint.bodyA) {
      posiA = Cueconstraint.bodyA.position;
    }
    var ConB = Cueconstraint.pointB;
    var posiB = { x: 0, y: 0 };
    if (Cueconstraint.bodyB) {
      posiB = Cueconstraint.bodyB.position;
    }
    strokeWeight(3);
    stroke("#B99976");
    // display the constraint line
    line(posiA.x + ConA.x, posiA.y + ConA.y, posiB.x + ConB.x, posiB.y + ConB.y);
    pop();

  };

  //function to set max velocity of cueball
  function setMaxVelocity(Cuevelocity) {
    return Cuevelocity > 0 ? min(Cuevelocity, 15) : max(Cuevelocity, -15);
  }


  // checks whether the cue ball is moving, returns boolean
  this.CueMoving = () => {
    // check the speed of the ball 
    if (
      Math.abs(this.Cueball.velocity.x) <= 0.05 &&
      Math.abs(this.Cueball.velocity.y) < 0.05
    )
      return true;
  };


  // check whether the cue ball is in field, returns boolean
  this.inField = () => {
    // check if the cue ball is on the board
    return cueball.Cueball.position.y >= 106 && cueball.Cueball.position.y <= 494;
  };


  // draws the cue Cueball
  this.draw = () => {
    push();
    fill("white");
    hp.drawVertices(this.Cueball.vertices);
    stroke(0);
    strokeWeight(4);
    drawConstraint(this.CueballConstraint);
    // check if cue stick should be drawn
    if(this.drawing ===true){
      this.drawCueStick();
    }
    pop();

  };

}


