# 3D Dice Roll Animation

A small, interactive dice roller built with vanilla HTML, CSS and JavaScript. No dependencies, build tools or installation are required.

## Live demo

[Open the interactive demo](https://ptilev.github.io/3d-dice-roll-animation/)

## Features

- Six CSS faces forming a three-dimensional cube
- Random results from 1 to 6
- Animated rotation to the selected face
- Keyboard-accessible roll button and screen-reader result announcement
- Reduced-motion support
- Responsive layout

## Run locally

Download or clone this repository and open `index.html` in a modern browser.

## Implementation

- `index.html`: markup for the six faces and the demo controls.
- `style.css`: perspective, 3D face placement, pip styling and page layout.
- `script.js`: builds the pips, selects a random value and animates the cube to the corresponding orientation. The result is chosen before animation; this is not a physics simulation. `Math.random()` is intended for casual games, not security-sensitive applications.

To reuse the component, copy the dice markup, its CSS rules and the JavaScript logic into your project. The demo uses the IDs `dice`, `roll` and `result`; adjust these if you integrate more than one component.

## Example application

Dice rolling is a familiar interaction in board games such as Ludo. You can [play Ludo (Не се сърди човече) on Yabaaa](https://yabaaa.com/bg/игри/не-се-сърди-човече/).

This repository is a standalone implementation, not a copy of the Yabaaa production game's source code.

## License

MIT — see [LICENSE](LICENSE).
