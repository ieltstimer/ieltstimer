# How to Host Your Website on GitHub

This guide will help you host your **IELTS Invigilator Tool** for free using GitHub Pages.

## Prerequisites
1.  A **GitHub Account** (Sign up at [github.com](https://github.com)).
2.  **Git** installed on your computer.

---

## Method 1: Uploading Files Manually (Easiest for Beginners)

1.  **Create a New Repository**:
    *   Go to [GitHub.com](https://github.com) and sign in.
    *   Click the **+** icon in the top-right corner and select **New repository**.
    *   **Repository name**: `ielts-timer` (or any name you like).
    *   **Public/Private**: Choose **Public** (required for free GitHub Pages).
    *   Click **Create repository**.

2.  **Upload Your Files**:
    *   On the next screen, scroll down and look for the link: **uploading an existing file**.
    *   Drag and drop **all** your project files (`index.html`, `style.css`, `script.js`, `sw.js`, `images/`, `sounds/`, `README.md`) into the box.
    *   **Wait** for them to upload.
    *   In the "Commit changes" box at the bottom, type "Initial commit".
    *   Click **Commit changes**.

3.  **Enable GitHub Pages**:
    *   Go to the **Settings** tab of your repository.
    *   On the left sidebar, click **Pages**.
    *   Under **Build and deployment** > **Source**, select **Deploy from a branch**.
    *   Under **Branch**, select **main** (or `master`) and folder **/(root)**.
    *   Click **Save**.

4.  **Visit Your Site**:
    *   Wait about 1-2 minutes.
    *   Refresh the page. You will see a link at the top like: `https://yourusername.github.io/ielts-timer/`.
    *   Click it to see your live website!

---

## Method 2: Using Command Line (Git)

If you are comfortable with the terminal/command prompt:

1.  **Initialize Git**:
    Open your project folder in the terminal and run:
    ```bash
    git init
    git add .
    git commit -m "First commit"
    ```

2.  **Create Repo on GitHub**:
    Follow step 1 in Method 1 above to create an empty repository.

3.  **Push Code**:
    Copy the commands shown on the GitHub page under "…or push an existing repository from the command line" and run them. They look like this:
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/ielts-timer.git
    git branch -M main
    git push -u origin main
    ```

4.  **Enable Pages**:
    Follow step 3 in Method 1 above.

---

## Important Note on Offline Functionality
Since we added a **Service Worker** (`sw.js`) for offline support, your computer might cache the old version of the site.
*   If you make changes and push them to GitHub, but don't see them live:
    *   Close all tabs of your website.
    *   Open it again and refresh (Ctrl+Shift+R or Cmd+Shift+R).
    *   The Service Worker usually updates in the background after you close and reopen the page.
