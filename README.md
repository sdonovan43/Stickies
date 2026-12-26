# Stickies - Digital Sticky Notes

A cross-platform sticky notes application with rich text editing, timers, alarms, and task management.

## Features

- **Rich Text Editing**: Format text with bold, italic, underline, lists, and more
- **Media Support**: Insert images and files into notes
- **Realistic Visual Design**: Paper textures, color palettes, and visual effects
- **Timer & Alarm System**: Set timers for individual notes
- **Task Management**: Create and manage tasks within notes
- **Cross-Platform Sync**: Synchronize data across devices
- **Customization**: Themes, font sizes, and layout options
- **Desktop Overlay**: Works as a true desktop overlay (like Windows Sticky Notes)

## Desktop Overlay Functionality

This application now functions as a true desktop overlay that:

1. **Appears directly on the Windows desktop background**
2. **Stays always on top of other windows** 
3. **Is transparent so it doesn't block the desktop**
4. **Can be moved around by dragging notes**
5. **Maintains all existing functionality while appearing as a desktop background application**

The implementation closely mimics Windows Sticky Notes behavior, providing a familiar and intuitive experience.

## Technologies Used

- **Electron.js** - Cross-platform desktop application framework
- **Node.js** - Backend runtime environment
- **HTML/CSS/JavaScript** - Frontend technologies
- **Electron Store** - Local storage solution
- **UUID** - Unique identifier generation
- **Moment.js** - Date/time manipulation

## Project Structure

```
stickies/
├── src/
│   ├── main.js          # Main application entry point
│   ├── index.html       # Main HTML file
│   ├── styles.css       # Application styles
│   └── renderer.js      # Frontend logic
├── assets/              # Static assets (images, icons)
└── docs/                # Documentation
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/sdonovan43/Stickies.git
cd Stickies
```

2. Navigate to the project directory:
```bash
cd stickies
```

3. Install dependencies:
```bash
npm install
```

## Running the Application

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## Building the Application

To build a distributable version:
```bash
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see [LICENSE](LICENSE) for details.

## Author

Sticky Notes Team
