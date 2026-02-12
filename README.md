# Valentine's Day Surprise Website 💖

A romantic, playful single-page React application created as a Valentine's Day surprise for Nayanthara.

## Features

- ✨ Smooth fade page transitions
- 💖 Floating animated hearts background
- ⌨️ Custom typing animation effects
- 🎵 Romantic background music (starts on first interaction)
- 🎉 Confetti animation on final page
- 💕 Pulsing heart animations
- 📱 Fully responsive design
- 🎯 Playful interactive elements (moving YES button)

## Tech Stack

- React 18.2.0
- Plain CSS (no animation libraries)
- Create React App setup
- Functional components with hooks

## Project Structure

```
valentines-surprise/
├── public/
│   ├── index.html
│   └── romantic.mp3          # Place your audio file here
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx
│   │   ├── MessagePage.jsx
│   │   ├── QuestionPage.jsx
│   │   └── FinalPage.jsx
│   ├── App.jsx
│   ├── index.js
│   └── styles.css
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

### 2. Add Background Music

**Important:** You need to add a romantic background music file:

1. Find or download a romantic MP3 file (e.g., instrumental, soft music)
2. Rename it to `romantic.mp3`
3. Place it in the `public/` folder:
   ```
   public/romantic.mp3
   ```

**Note:** If you don't have a music file, the website will still work, but without background music. You can skip this step if you prefer.

### 3. Start the Development Server

Run the following command:

```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

## How to Use

1. **Landing Page**: Read the warning message and click "Enter If You Love Me 😌"
   - This will start the background music (if audio file is present)

2. **Message Page**: Enjoy the typed romantic messages and click "Continue to Important Question 😏"

3. **Question Page**: Try to click the YES button (it moves when you hover/touch!)
   - Clicking NO will show a playful modal and automatically proceed

4. **Final Page**: Enjoy the confetti celebration and romantic message!

## Customization

### Change the Name

To change "Nayanthara" to a different name, search and replace in:
- `src/components/LandingPage.jsx` (line with "Happy Valentine's Day")
- `src/components/QuestionPage.jsx` (question text)
- `src/components/FinalPage.jsx` (final heading)

### Adjust Music Volume

In `src/App.jsx`, change the volume value:
```javascript
audioRef.current.volume = 0.4; // Change 0.4 to any value between 0.0 and 1.0
```

### Modify Colors

Edit the gradient backgrounds in `src/styles.css`:
- `.landing-page` - Landing page background
- `.message-page` - Message page background
- `.question-page` - Question page background
- `.final-page` - Final page background

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Music Not Playing?
- Ensure `romantic.mp3` is in the `public/` folder
- Check browser console for audio errors
- Some browsers require user interaction before playing audio (this is handled automatically)

### Buttons Not Working?
- Ensure JavaScript is enabled
- Check browser console for errors
- Try refreshing the page

### Styling Issues?
- Clear browser cache
- Ensure `styles.css` is properly imported in `index.js`

## Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `build/` folder.

## Notes

- The website works completely offline (except for initial npm install)
- No backend required
- All animations use pure CSS
- Typing effects use React hooks (no external libraries)

## Enjoy! 💕

Made with love and a lot of React hooks 😊

