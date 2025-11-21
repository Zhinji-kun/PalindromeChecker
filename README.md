# C++ Palindrome Checker

A web-based palindrome checker with a **C++ backend using cpp-httplib** and an interactive **HTML/CSS/JS frontend**. Users can type a phrase or word, and the app will determine if it’s a palindrome, ignoring **spaces, punctuation, and letter casing**.

---

## Project Structure
```
PalindromeChecker/
├── cpp-httplib/ # Contains httplib.h (single-header HTTP library)
├── src/
│ └── PalindromeChecker.cpp # C++ backend server
├── web/
│ ├── index.html # Frontend interface
│ ├── style.css # Styling
│ └── script.js # Frontend logic
├── PalindromeChecker.exe # Compiled executable (Windows)
└── README.md # This file
```
---

## Features

### Core Functionality
- **C++ Backend**: Processes palindrome checks quickly using cpp-httplib.
- **Case & Space Insensitive**: Ignores spaces, punctuation, and capitalization.
- **Interactive Frontend**: HTML/CSS/JS interface with responsive design.
- **Dynamic Feedback**: Shows results immediately without reloading the page.
- **Modern UI**: Gradient background combining hues of sunset and sunrise.

---

## Usage

### Start the Backend Server

#### Windows (MinGW)
```powershell
# Navigate to the project directory
cd D:\CPlusPlus\PalindromeChecker

# Compile the C++ server
& "C:/mingw64/bin/g++.exe" ".\PalindromeChecker.cpp" -o ".\PalindromeChecker.exe" -std=c++17 -D_WIN32_WINNT=0x0A00 -lws2_32

# Run the server
.\PalindromeChecker.exe
```
The server will start at: http://localhost:8080.

Open the Web Interface
Open your browser (Chrome, Firefox, Edge, Safari).

Navigate to: http://localhost:8080

The interface will display a text input box and a “Check Palindrome” button.

Check a Palindrome
Type any word or phrase.

Click Check Palindrome or press Enter.

The app ignores spaces and capitalization:

"Taco Cat" → ✅ Palindrome

"Hello World" → ❌ Not a palindrome

API Endpoint
POST /api/check

Request:

Content-Type: application/x-www-form-urlencoded
Body: text=<your_phrase>
Response:

Success: {"result": true}   # Is a palindrome
Error: {"result": false}    # Not a palindrome
Example (curl):

curl -X POST http://localhost:8080/api/check \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "text=Taco Cat"
Response: {"result": true}

Architecture
```
┌───────────────────────────────────┐
│        Frontend (Browser)         │
│  ┌─────────────────────────────┐  │
│  │  HTML/CSS/JS Interface      │  │
│  │  - Input box & button       │  │
│  │  - Dynamic result display   │  │
│  │  - Responsive design        │  │
│  └─────────────────────────────┘  │
└───────────────┬───────────────────┘
                │ HTTP POST
                │ (text input)
                ▼
┌───────────────────────────────────┐
│       Backend (C++ Server)        │
│  ┌─────────────────────────────┐  │
│  │  cpp-httplib HTTP Server    │  │
│  │  - Parse request            │  │
│  │  - Normalize text           │  │
│  │  - Check palindrome         │  │
│  │  - Return JSON result       │  │
│  │  - Serve static files       │  │
│  └─────────────────────────────┘  │
└───────────────────────────────────┘
```
Technical Details
##Backend (C++)
- HTTP Library: cpp-httplib (single-header)

- Server Port: 8080

- CORS: Enabled for local testing

- Static Files: Served from ./web directory

- Text Handling: Converts input to lowercase, removes non-alphanumeric characters

##Frontend (JavaScript)
- Vanilla JS, no frameworks

- Async API calls to /api/check

- Updates UI dynamically based on server response

##Styling (CSS)
- Sunset-to-sunrise gradient background

- Responsive design using Flexbox and Grid

- Smooth button hover animations

Troubleshooting
#Server Issues
- Port 8080 in use: Change port in PalindromeChecker.cpp (svr.listen("localhost", PORT);)

- Compilation errors: Ensure you have C++17 support and -lws2_32 flag on Windows

- Server won’t start: Check firewall and port availability

#Browser Issues
Interface not loading: Verify server is running at http://localhost:8080

API errors: Open browser console and server logs

Results not updating: Ensure script.js is correctly linked in index.html

Platform-Specific Notes
Windows: Requires -lws2_32 flag for socket support (MinGW or MSVC)

Linux/Mac: Requires -pthread flag

#Browser Compatibility
- ✅ Chrome/Edge (Chromium) – Recommended
- ✅ Firefox
- ✅ Safari
- ⚠️ Internet Explorer – Not supported

#Security Notes
- Runs on localhost only

- No external dependencies

- Input validation on frontend and backend

- No data persistence (history cleared on page refresh)

#Future Enhancements
- History of checked phrases

- Option to highlight palindrome letters

- Dark/light themes

- Persistent storage using localStorage or backend database

- Advanced string normalization (diacritics, emojis, etc.)

- A palindrome library, for palindromes you've found or made

#License
This project is for educational purposes. The cpp-httplib library is MIT licensed.

#Credits
cpp-httplib: yhirose/cpp-httplib

Design Inspiration: Modern web apps

Development: Custom C++ backend + HTML/CSS/JS frontend

#Support
Verify backend server is running

Check browser console for errors

Review server console output for backend logs

Version: 1.0
Last Updated: November 2025
Status: Fully Functional ✅
