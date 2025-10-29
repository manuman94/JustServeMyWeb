# Testing Checklist for JustServeMyWeb

Use this checklist to verify all features are working correctly.

## ✅ Initial Setup Testing

### Master Password Setup

- [ ] Fresh install shows setup screen
- [ ] Cannot set password < 8 characters
- [ ] Passwords must match (confirmation)
- [ ] After setup, redirects to dashboard
- [ ] Setup screen doesn't appear on subsequent visits
- [ ] Cannot access setup again after initial setup

## ✅ Authentication Testing

### Login

- [ ] Login screen appears after setup
- [ ] Correct password logs in successfully
- [ ] Wrong password shows error
- [ ] Empty password shows validation error
- [ ] Session persists after page refresh
- [ ] Cookie is HTTP-only and secure (in production)

### Logout

- [ ] Logout button works
- [ ] After logout, redirects to login
- [ ] Cannot access dashboard after logout
- [ ] Auth cookie is cleared

### Session Management

- [ ] Authenticated users can access dashboard
- [ ] Unauthenticated users are redirected to login
- [ ] Token expires after 24 hours
- [ ] Expired token redirects to login

## ✅ Slug Validation Testing

### Valid Slugs

- [ ] Accepts: `my-project`
- [ ] Accepts: `project123`
- [ ] Accepts: `test-site-2024`
- [ ] Accepts: `a` (single character)
- [ ] Accepts: 63 character slug

### Invalid Slugs

- [ ] Rejects: `My-Project` (uppercase)
- [ ] Rejects: `my_project` (underscore)
- [ ] Rejects: `my project` (space)
- [ ] Rejects: `-my-project` (starts with hyphen)
- [ ] Rejects: `my-project-` (ends with hyphen)
- [ ] Rejects: `my--project` (consecutive hyphens)
- [ ] Rejects: `my.project` (dots)
- [ ] Rejects: 64+ character slug
- [ ] Rejects: empty slug
- [ ] Rejects: special characters (`!@#$%`)

### Duplicate Prevention

- [ ] Cannot create project with existing slug
- [ ] Shows clear error message for duplicates
- [ ] Case-insensitive duplicate detection

## ✅ File Upload Testing

### Valid Uploads

- [ ] Accepts valid ZIP file
- [ ] Handles small files (< 1MB)
- [ ] Handles medium files (1-10MB)
- [ ] Handles large files (up to 100MB)
- [ ] Shows upload progress
- [ ] Extracts ZIP correctly
- [ ] Creates correct directory structure

### Invalid Uploads

- [ ] Rejects non-ZIP files (.txt, .pdf, .jpg)
- [ ] Rejects files > 100MB
- [ ] Shows clear error message
- [ ] Rejects corrupted ZIP files
- [ ] Rejects empty ZIP files
- [ ] Handles ZIP with nested directories

### File Structure

- [ ] Files extracted to `/html/s/<slug>/`
- [ ] Preserves directory structure from ZIP
- [ ] Preserves file permissions
- [ ] Handles files with special characters in names

## ✅ Project Management Testing

### View Projects

- [ ] Empty state shows when no projects
- [ ] Lists all projects in table
- [ ] Shows correct slug for each project
- [ ] Shows original filename
- [ ] Shows file size (formatted correctly)
- [ ] Shows creation date/time
- [ ] Shows clickable URL
- [ ] Sorts by creation date (newest first)

### Create Project

- [ ] "New Project" button navigates to form
- [ ] Form validates slug in real-time
- [ ] Form validates file selection
- [ ] Submit button disabled during upload
- [ ] Shows upload progress/loading state
- [ ] Success redirects to project list
- [ ] New project appears in list
- [ ] Project is immediately accessible

### Delete Project

- [ ] Delete button works for each project
- [ ] Shows confirmation dialog
- [ ] Cancel keeps project
- [ ] Confirm deletes project
- [ ] Project removed from list
- [ ] Project directory deleted from disk
- [ ] Project removed from database
- [ ] URL returns 404 after deletion

### Project Access

- [ ] Project accessible at `/s/<slug>/`
- [ ] Index.html served by default
- [ ] Subdirectories work (e.g., `/s/<slug>/images/logo.png`)
- [ ] Static assets load correctly (CSS, JS, images)
- [ ] Relative paths work correctly
- [ ] Returns 404 for non-existent files

## ✅ UI/UX Testing

### Responsive Design

- [ ] Works on desktop (1920x1080)
- [ ] Works on laptop (1366x768)
- [ ] Works on tablet (768x1024)
- [ ] Works on mobile (375x667)
- [ ] No horizontal scrolling
- [ ] Touch-friendly buttons on mobile

### Forms

- [ ] Clear validation messages
- [ ] Error states are visible
- [ ] Success states are visible
- [ ] Loading states show spinner/busy indicator
- [ ] Form inputs have proper labels
- [ ] Placeholder text is helpful
- [ ] Auto-focus on first input

### Navigation

- [ ] All buttons work
- [ ] Links open in correct context
- [ ] External links open in new tab
- [ ] Back button works correctly
- [ ] Page titles are correct

## ✅ Security Testing

### Input Validation

- [ ] SQL injection attempts blocked
- [ ] XSS attempts sanitized
- [ ] Path traversal attempts blocked (`../../../etc/passwd`)
- [ ] Script injection in filenames handled
- [ ] Special characters in slugs rejected

### Authentication

- [ ] Cannot access API without auth cookie
- [ ] Cannot forge JWT token
- [ ] Password is hashed in database (not plain text)
- [ ] Rate limiting prevents brute force
- [ ] Session timeout works

### File Security

- [ ] Cannot upload executable files disguised as ZIP
- [ ] Cannot overwrite existing projects
- [ ] Cannot access files outside `/s/` directory
- [ ] Symlinks in ZIP are handled safely
- [ ] File size limits enforced

## ✅ Performance Testing

### Load Times

- [ ] Dashboard loads in < 1 second
- [ ] Login/setup responds in < 500ms
- [ ] File list renders quickly (100+ projects)
- [ ] Static files serve quickly

### Upload Performance

- [ ] 1MB file uploads in < 2 seconds (local)
- [ ] 10MB file uploads in < 10 seconds (local)
- [ ] 100MB file uploads without timeout
- [ ] Progress indicator is accurate

### Database

- [ ] Queries are fast (< 100ms)
- [ ] No N+1 queries
- [ ] Proper indexes used

## ✅ Docker Testing

### Build

- [ ] Docker image builds without errors
- [ ] Build completes in reasonable time
- [ ] Image size is reasonable (< 500MB)
- [ ] Multi-stage build works

### Run

- [ ] Container starts successfully
- [ ] Ports are correctly exposed
- [ ] Volumes mount correctly
- [ ] Environment variables work
- [ ] Logs are visible
- [ ] Container restarts after crash

### Persistence

- [ ] Database persists after restart
- [ ] Uploaded files persist after restart
- [ ] Settings persist after restart

## ✅ Production Testing

### Environment

- [ ] Production build works
- [ ] Environment variables are read
- [ ] JWT_SECRET is not default value
- [ ] HTTPS works (if using reverse proxy)
- [ ] Static files are served with correct headers

### Error Handling

- [ ] Server errors show user-friendly messages
- [ ] 404s are handled gracefully
- [ ] Network errors are caught
- [ ] Database errors are logged
- [ ] File system errors are handled

### Monitoring

- [ ] Logs are written correctly
- [ ] Error stack traces in development only
- [ ] Console.log in production shows important info
- [ ] CPU usage is reasonable
- [ ] Memory usage is stable

## ✅ CapRover Testing

### Deployment

- [ ] captain-definition is valid JSON
- [ ] Dockerfile path is correct
- [ ] Build succeeds on CapRover
- [ ] App starts after deployment
- [ ] Health check passes

### Configuration

- [ ] Environment variables set in CapRover
- [ ] Persistent volumes configured
- [ ] Port mapping correct
- [ ] Domain/subdomain works

## 🐛 Bug Reporting

If you find issues:

1. **What**: Describe the bug
2. **Steps**: How to reproduce
3. **Expected**: What should happen
4. **Actual**: What actually happens
5. **Environment**: Browser, OS, Node version
6. **Logs**: Any error messages

---

## ✨ Feature Test Scenarios

### Scenario 1: New User

1. Visit app for first time
2. Set master password
3. Create first project
4. View project in browser
5. Logout and login again

### Scenario 2: Multiple Projects

1. Login
2. Create 5 different projects
3. Verify all are listed
4. Delete one project
5. Verify deletion

### Scenario 3: Edge Cases

1. Try invalid slugs
2. Try duplicate slugs
3. Try large file
4. Try corrupted ZIP
5. Try without authentication

### Scenario 4: Production Deploy

1. Build Docker image
2. Run container
3. Test all features in container
4. Restart container
5. Verify persistence

---

**Test Coverage Target: 100%**

Make sure all checkboxes are checked before deploying to production!
