---
description: Test changes to the Windsurf Learning App
---

# Workflow: Test Learning App Changes

Follow these steps to test changes made to the Windsurf Learning App:

1. Start the local web server
   - Open a terminal in the project directory
   - Run: `python -m http.server 8000`
   - Keep this server running in the background

2. Open browser preview
   - Use the browser preview feature to open http://localhost:8000
   - This will show the app in a new tab with console logs

3. Test interactive elements
   - Click the increment (+) and decrement (-) buttons in the Interactive Counter section
   - Verify the counter value updates correctly
   - Add a task in the Task List section
   - Verify the task appears in the list

4. Check browser console
   - Open the browser DevTools console
   - Look for any JavaScript errors or warnings
   - Verify no console errors appear during interactions

5. Test responsive design
   - Resize the browser window to different sizes
   - Verify the layout adapts correctly to mobile and desktop views

6. Stop the server when done
   - Press Ctrl+C in the terminal to stop the Python server
