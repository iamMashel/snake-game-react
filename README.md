# 🐍 Snake Game - React

A modern, smooth, and beautifully designed Snake Game built with React and Vite. Experience the classic arcade game with a polished UI, smooth animations, and responsive controls.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🎮 **Classic Snake Gameplay** - Eat food, grow longer, avoid walls and yourself
- 🎨 **Modern UI Design** - Beautiful gradient backgrounds and smooth animations
- ⚡ **Smooth Performance** - Optimized rendering for buttery-smooth gameplay
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎯 **Score Tracking** - Real-time score display with visual feedback
- 🚀 **Progressive Difficulty** - Game speed increases as you score higher
- ⌨️ **Keyboard Controls** - Intuitive arrow key navigation
- 🎭 **Visual Feedback** - Animated food items and gradient snake segments

## 🎮 How to Play

1. Click the **Start** button to begin the game
2. Use **Arrow Keys** (↑ ↓ ← →) to control the snake's direction
3. Eat the red food items to grow and increase your score
4. Avoid hitting the walls or your own tail
5. The game gets faster as your score increases
6. Click **Restart** to start a new game anytime

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/iamMashel/snake-game-react.git
cd snake-game-react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`)

## 📦 Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## 🛠️ Technologies Used

- **React 19.2.0** - UI library
- **Vite 7.2.4** - Build tool and dev server
- **Framer Motion 12.23.26** - Animation library
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## 📁 Project Structure

```
snake-game-react/
├── public/              # Static assets
├── src/
│   ├── App.jsx         # Main app component
│   ├── SnakeGame.jsx   # Snake game component
│   ├── main.jsx        # Application entry point
│   ├── index.css       # Global styles
│   └── assets/         # Image assets
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── postcss.config.js   # PostCSS configuration
└── README.md           # This file
```

## 🎯 Game Mechanics

- **Grid Size**: 20x20 cells
- **Initial Speed**: 140ms per move
- **Speed Increase**: Decreases by 6ms per food eaten (minimum 60ms)
- **Starting Position**: Center of the grid (8, 8)
- **Collision Detection**: Walls and self-collision detection

## 🎨 Customization

You can easily customize the game by modifying constants in `src/SnakeGame.jsx`:

- `ROWS` and `COLS` - Change grid size
- `speed` - Adjust initial game speed
- Colors and styling - Modify the inline styles for different themes

## 🤝 Contributing

Contributions are welcome! If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**iamMashel**

- GitHub: [@iamMashel](https://github.com/iamMashel)
- Repository: [snake-game-react](https://github.com/iamMashel/snake-game-react)

## 🙏 Acknowledgments

- Classic Snake game concept
- Built with modern React best practices
- Inspired by retro arcade games

---

⭐ If you like this project, please give it a star on GitHub!
