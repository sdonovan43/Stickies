// Global variables
let notes = [];
let settings = {};
const ipcRenderer = window.electronAPI || require('electron').ipcRenderer;

// DOM Elements
const notesContainer = document.getElementById('notes-container');
const newNoteBtn = document.getElementById('new-note-btn');
const settingsBtn = document.getElementById('settings-btn');

// Initialize the application
async function init() {
    try {
        // Load notes and settings
        notes = await ipcRenderer.invoke('get-notes');
        settings = await ipcRenderer.invoke('get-settings');
        
        // Position notes under all open windows (if any)
        positionNotesUnderWindows();
        
        // Render existing notes
        renderNotes();
        
        // Setup event listeners
        setupEventListeners();
    } catch (error) {
        console.error('Error initializing application:', error);
    }
}

// Position notes under all open windows when starting
function positionNotesUnderWindows() {
    try {
        // Get screen dimensions using Electron's screen API
        const { screen } = require('electron');
        const primaryDisplay = screen.getPrimaryDisplay();
        const { width, height } = primaryDisplay.size;
        
        // If we have existing notes, position them appropriately
        if (notes.length > 0) {
            // Position notes near the bottom of the screen to appear under windows
            const noteHeight = 200; // Approximate height of a note
            const margin = 20;
            
            notes.forEach((note, index) => {
                // Calculate position to place notes near bottom of screen
                const x = margin + (index * 10); // Slight offset for multiple notes
                const y = Math.max(0, height - noteHeight - margin);
                
                // Ensure note position is set properly
                if (!note.position) {
                    note.position = { x: 0, y: 0 };
                }
                note.position.x = x;
                note.position.y = y;
            });
        }
    } catch (error) {
        console.error('Error positioning notes under windows:', error);
        // Fallback to default positioning if there's an error
        if (notes.length > 0) {
            notes.forEach((note, index) => {
                if (!note.position) {
                    note.position = { x: 0, y: 0 };
                }
                note.position.x = 100 + (index * 20);
                note.position.y = 100;
            });
        }
    }
}

// Setup event listeners
function setupEventListeners() {
    // New note button
    newNoteBtn.addEventListener('click', () => {
        createNewNote();
    });
    
    // Settings button
    settingsBtn.addEventListener('click', () => {
        openSettings();
    });
}

// Create a new note
async function createNewNote() {
    // Pastel color palette
    const pastelColors = [
        '#FFD1DC', // Light Pink
        '#FFB6C1', // Light Salmon
        '#FFA07A', // Light Salmon
        '#FFDAB9', // Peach Puff
        '#FFE4B5', // Moccasin
        '#FFF8DC', // Cornsilk
        '#F0E68C', // Khaki
        '#98FB98', // Pale Green
        '#90EE90', // Light Green
        '#ADFF2F', // Green Yellow
        '#7FFF00', // Chartreuse
        '#00FA9A', // Medium Spring Green
        '#00CED1', // Dark Turquoise
        '#87CEEB', // Sky Blue
        '#B0E0E6', // Powder Blue
        '#ADD8E6', // Light Blue
        '#B0C4DE', // Light Steel Blue
        '#DDA0DD', // Plum
        '#E0B0FF', // Mauve
        '#DA70D6'  // Orchid
    ];
    
    // Get a random pastel color
    const randomColor = pastelColors[Math.floor(Math.random() * pastelColors.length)];
    
    // Calculate offset position for new note
    let newX = 100;
    let newY = 100;
    
    if (notes.length > 0) {
        // Get the last note's position
        const lastNote = notes[notes.length - 1];
        
        // Calculate offset - 20px spacing between notes
        newX = lastNote.position.x + 20;
        newY = lastNote.position.y + 20;
        
        // Ensure we don't go off-screen
        const { screen } = require('electron');
        const primaryDisplay = screen.getPrimaryDisplay();
        const { width, height } = primaryDisplay.size;
        
        // If the new position would go off-screen, reset to starting position
        if (newX > width - 200 || newY > height - 200) {
            newX = 100;
            newY = 100;
        }
    }
    
    const note = {
        id: Date.now().toString(),
        title: 'Untitled Note',
        content: '',
        color: randomColor,
        size: 'medium',
        position: { x: newX, y: newY },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    notes.push(note);
    await saveNotes();
    renderNotes();
}

// Save notes to storage
async function saveNotes() {
    try {
        await ipcRenderer.invoke('save-notes', notes);
    } catch (error) {
        console.error('Error saving notes:', error);
    }
}

// Render all notes
function renderNotes() {
    // Clear existing notes
    notesContainer.innerHTML = '';
    
    // Create note elements
    notes.forEach(note => {
        const noteElement = createNoteElement(note);
        notesContainer.appendChild(noteElement);
    });
}

// Create a single note element
function createNoteElement(note) {
    const noteElement = document.createElement('div');
    noteElement.className = `note note-${note.size}`;
    noteElement.style.backgroundColor = note.color;
    noteElement.setAttribute('data-id', note.id);
    
    // Set position
    noteElement.style.left = `${note.position.x}px`;
    noteElement.style.top = `${note.position.y}px`;
    
    // Note header
    const noteHeader = document.createElement('div');
    noteHeader.className = 'note-header';
    
    const noteTitle = document.createElement('div');
    noteTitle.className = 'note-title';
    noteTitle.textContent = note.title;
    noteTitle.contentEditable = true;
    
    // Add click handler to ensure focus on title editing
    noteTitle.addEventListener('click', (e) => {
        // Ensure the element gets focus when clicked
        setTimeout(() => {
            noteTitle.focus();
        }, 0);
    });
    
    // Prevent default behavior that might interfere with editing
    noteTitle.addEventListener('mousedown', (e) => {
        e.stopPropagation();
    });
    
    noteTitle.addEventListener('blur', () => {
        updateNoteTitle(note.id, noteTitle.textContent);
    });
    
    noteTitle.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            noteTitle.blur();
        }
    });
    
    const noteActions = document.createElement('div');
    noteActions.className = 'note-actions';
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'note-action-btn';
    deleteBtn.innerHTML = '&times;';
    deleteBtn.title = 'Delete Note';
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteNote(note.id);
    });
    
    noteActions.appendChild(deleteBtn);
    noteHeader.appendChild(noteTitle);
    noteHeader.appendChild(noteActions);
    
    // Note content
    const noteContent = document.createElement('div');
    noteContent.className = 'note-content';
    noteContent.contentEditable = true;
    noteContent.textContent = note.content;
    noteContent.addEventListener('input', () => {
        updateNoteContent(note.id, noteContent.textContent);
    });
    
    // Add click handler to ensure focus on content editing
    noteContent.addEventListener('click', (e) => {
        // Ensure the element gets focus when clicked
        setTimeout(() => {
            noteContent.focus();
        }, 0);
    });
    
    // Add elements to note
    noteElement.appendChild(noteHeader);
    noteElement.appendChild(noteContent);
    
    // Make note draggable
    makeNoteDraggable(noteElement, note.id);
    
    return noteElement;
}

// Make a note draggable
function makeNoteDraggable(noteElement, noteId) {
    let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    
    // Use a more specific approach to prevent drag from interfering with title editing
    noteElement.addEventListener('mousedown', function(e) {
        // Check if the click was on the title element or its children
        const isTitleElement = e.target.classList.contains('note-title');
        
        if (isTitleElement) {
            // If clicking on title, don't start dragging
            return;
        }
        
        // Otherwise, proceed with drag
        e = e || window.event;
        e.preventDefault();
        
        // Get the mouse cursor position at startup
        pos3 = e.clientX;
        pos4 = e.clientY;
        
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    });
    
    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        
        // Calculate the new cursor position
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        
        // Set the element's new position
        noteElement.style.top = (noteElement.offsetTop - pos2) + "px";
        noteElement.style.left = (noteElement.offsetLeft - pos1) + "px";
        
        // Update note position in memory
        const note = notes.find(n => n.id === noteId);
        if (note) {
            note.position.x = noteElement.offsetLeft;
            note.position.y = noteElement.offsetTop;
        }
    }
    
    function closeDragElement() {
        // Stop moving when mouse button is released
        document.onmouseup = null;
        document.onmousemove = null;
        
        // Save updated positions
        saveNotes();
    }
}

// Update note content
function updateNoteContent(noteId, content) {
    const note = notes.find(n => n.id === noteId);
    if (note) {
        note.content = content;
        note.updatedAt = new Date().toISOString();
        saveNotes();
    }
}

// Update note title
function updateNoteTitle(noteId, title) {
    const note = notes.find(n => n.id === noteId);
    if (note && title !== note.title) {
        note.title = title;
        note.updatedAt = new Date().toISOString();
        saveNotes();
    }
}

// Delete a note
function deleteNote(noteId) {
    notes = notes.filter(note => note.id !== noteId);
    renderNotes();
    saveNotes();
}

// Open settings modal (placeholder)
function openSettings() {
    alert('Settings functionality would be implemented here');
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);