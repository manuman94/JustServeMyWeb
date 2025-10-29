# Example Project for JustServeMyWeb

This is a simple example website that you can use to test your JustServeMyWeb installation.

## Contents

- `index.html` - Main HTML page
- `style.css` - Styling
- `script.js` - Interactive JavaScript
- `assets/test.txt` - Test file in subdirectory

## How to Use

### Create a ZIP file

**On Windows:**

1. Select all files and folders in this directory
2. Right-click → "Send to" → "Compressed (zipped) folder"
3. Name it `example-project.zip`

**On macOS:**

1. Select all files and folders in this directory
2. Right-click → "Compress Items"
3. Rename to `example-project.zip`

**On Linux:**

```bash
cd example-project
zip -r example-project.zip *
```

### Upload to JustServeMyWeb

1. Login to your JustServeMyWeb instance
2. Click "New Project"
3. Enter slug: `example` (or any valid slug)
4. Select the `example-project.zip` file
5. Click "Create Project"
6. Visit `/s/example/` to see it live!

## What This Tests

- ✅ HTML file serving
- ✅ CSS loading
- ✅ JavaScript execution
- ✅ Subdirectory assets
- ✅ Interactive elements

## Expected Result

You should see a beautiful gradient page with:

- A welcome message
- Multiple cards with information
- A clickable button that shows a success message
- A link to test asset loading
- All styling and interactivity working

## Troubleshooting

**Page doesn't load:**

- Make sure the ZIP contains files at the root level
- Check that `index.html` exists in the root
- Verify the project was created successfully

**CSS/JS not loading:**

- Check browser console for errors
- Verify file paths are relative (not absolute)
- Make sure files were extracted correctly

**Assets not loading:**

- Check that subdirectories were preserved
- Verify the `assets/` folder exists
- Check file permissions

## Customization

Feel free to modify this example:

- Change colors in `style.css`
- Add more interactivity in `script.js`
- Add images or other assets
- Test your own website structure

---

**Happy testing! 🚀**
