# Snooker Game – Graphics Programming

An interactive 2D Snooker Game developed using JavaScript, p5.js and Matter.js as part of the CM2030 Graphics Programming module.

The project simulates a snooker table with interactive balls, collision detection, physics-based movement, scoring and multiple game modes.

## Project Overview

This project recreates a snooker game environment using 2D graphics and physics simulation.

Players can position and release the white cue ball to interact with other balls on the table. The game includes different ball arrangements, collision detection, a scoring system and additional features designed to improve gameplay accessibility.

## Features

### Core Gameplay

- **2D Snooker Table:** Draws a snooker table with cushions, pockets, rails and the D-zone.
- **Physics Simulation:** Uses Matter.js to simulate ball movement, collisions, friction and bouncing.
- **Cue Ball Interaction:** Allows players to position and release the cue ball using mouse interaction.
- **Ball Collision Detection:** Detects collisions between the cue ball, coloured balls and red balls.
- **Pocket Detection:** Detects when balls enter pockets and removes potted balls from the playing field.
- **Ball Respawning:** Returns coloured balls to their original positions while red balls are removed.
- **Cue Stick Visualisation:** Displays a cue stick pointing towards the mouse position.

### Game Modes

Players can select between three different ball arrangements:

1. **Normal Mode:** Places the balls in their standard snooker starting positions.
2. **Random Red Ball Mode:** Randomly positions the red balls while keeping the coloured balls in their designated positions.
3. **Fully Random Mode:** Randomly positions both red and coloured balls.

### Scoring and Game Rules

- **Scoreboard:** Tracks points earned from successfully potted balls.
- **Foul System:** Detects certain rule violations and deducts points.
- **Snooker Rules:** Includes a help display explaining the basic game rules.
- **Game Timer:** Includes a 15-minute countdown timer.
- **Win Detection:** Displays a victory message when all balls have been cleared.

### Additional Features

- **Colour Blind Mode:** Changes selected ball colours to improve visibility for colour-blind players.
- **Interactive Instructions:** Displays basic game instructions through an in-game help option.
- **Cue Ball Replacement:** Allows the player to reposition the cue ball in the D-zone when it is potted.

## Technologies Used

| Technology | Purpose |
|---|---|
| JavaScript | Game logic and programming |
| p5.js | 2D graphics and rendering |
| Matter.js | Physics engine and collision simulation |
| HTML5 | Web page structure |
| CSS | Basic page styling |

## Project Structure

```text
Snooker-Game-Graphics-Programming/
│
├── libraries/
│   ├── p5.min.js
│   └── p5.sound.min.js
│
├── index.html
├── sketch.js
├── cueBall.js
├── snookerBalls.js
├── snookerTable.js
├── README.md
└── .gitignore
```

Matter.js is loaded externally through a CDN in the HTML file.

## How to Run the Game

### Prerequisites

- A modern web browser.
- A local development server, such as Visual Studio Code Live Server.
- An internet connection to load Matter.js from its CDN.

### Running Locally

1. Clone the repository:

```bash
git clone https://github.com/YOUR-USERNAME/Snooker-Game-Graphics-Programming.git
```

2. Navigate into the project directory:

```bash
cd Snooker-Game-Graphics-Programming
```

3. Open the project using Visual Studio Code.

4. Start the application using Live Server.

5. Open the local URL provided by Live Server in your browser.

## Game Controls

| Key / Interaction | Function |
|---|---|
| `1` | Select normal ball arrangement |
| `2` | Select random red ball arrangement |
| `3` | Select fully random ball arrangement |
| `4` | Toggle colour-blind mode before selecting a game mode |
| `5` | Display the snooker rules |
| `C` | Toggle cue stick visualisation |
| `R` | Restart the game |
| Mouse | Position and release the cue ball |

To start playing, select a game mode, position the white cue ball within the D-zone and release the mouse to begin gameplay.

## Gameplay Demonstration

A demonstration video of the project is available on YouTube:

[Watch the Snooker Game Demonstration](https://youtu.be/4CKknMqoMlI)

## What I Learned

Through this project, I gained practical experience in:

- Developing interactive applications using JavaScript.
- Applying object-oriented programming principles.
- Creating 2D graphics using p5.js.
- Implementing physics simulations using Matter.js.
- Handling collision detection between game objects.
- Managing game states and player interactions.
- Implementing scoring and foul detection systems.
- Creating randomised gameplay modes.
- Developing accessibility features through colour-blind mode.
- Working with mouse and keyboard input.

## Project Information

- **Project Name:** Snooker Game
- **Module:** CM2030 – Graphics Programming
- **Project Type:** Academic Game Development Project
- **Programming Language:** JavaScript
- **Graphics Library:** p5.js
- **Physics Engine:** Matter.js

---

Developed as part of my university coursework.
