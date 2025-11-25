# How to Push Your Project to GitHub

This guide will walk you through the steps to get your local project into a new GitHub repository.

## Prerequisites

1.  **Git Installed:** Make sure you have Git installed on your computer. You can download it from [git-scm.com](https://git-scm.com/).
2.  **GitHub Account:** You need a GitHub account. If you don't have one, sign up at [github.com](https://github.com).

---

## Step 1: Initialize a Git Repository Locally

First, you need to turn your project folder into a Git repository.

1.  **Open your terminal or command prompt.**
2.  **Navigate to your project's root directory.** This is the main folder containing all your project files (like `package.json`, `src`, etc.).
3.  **Run the following command** to initialize a Git repository:

    ```bash
    git init
    ```

---

## Step 2: Add and Commit Your Files

Next, you need to add your files to Git's tracking system and create a "commit," which is like a snapshot of your project at this point in time.

1.  **Add all files to the staging area:**

    ```bash
    git add .
    ```

2.  **Commit the files** with a message describing the changes. For the first commit, "Initial commit" is a common message.

    ```bash
    git commit -m "Initial commit"
    ```

---

## Step 3: Create a New Repository on GitHub

Now, let's create a home for your project on GitHub.

1.  **Go to GitHub** and log in.
2.  **Click the "+" icon** in the top-right corner and select **"New repository"**.
3.  **Name your repository.** It's a good practice to use the same name as your local project folder.
4.  **Add a description (optional).**
5.  **Choose "Public" or "Private."**
6.  **IMPORTANT:** **Do not** initialize the repository with a README, .gitignore, or license file, since your project already has these.
7.  **Click "Create repository."**

---

## Step 4: Connect Your Local Repository to GitHub

After creating the repository on GitHub, you'll see a page with some commands. We need the one that sets the "remote" URL.

1.  **Copy the URL** provided by GitHub under the "…or push an existing repository from the command line" section. It will look something like this: `https://github.com/your-username/your-repository-name.git`.
2.  **In your terminal, run the following command** to link your local project to the GitHub repository. Replace the URL with the one you copied.

    ```bash
    git remote add origin https://github.com/your-username/your-repository-name.git
    ```

3.  **Verify the connection** (optional):

    ```bash
    git remote -v
    ```
    You should see your repository URL listed for both `fetch` and `push`.

---

## Step 5: Push Your Code to GitHub

Finally, it's time to upload your committed files to GitHub.

1.  The default branch in your local repository might be named `master` or `main`. It's a good practice to rename it to `main` if it isn't already.

    ```bash
    git branch -M main
    ```

2.  **Push your code** from your local `main` branch to the `origin` (GitHub) repository. The `-u` flag sets the upstream branch so that in the future, you can just run `git push`.

    ```bash
    git push -u origin main
    ```

---

## All Done!

That's it! If you refresh your repository page on GitHub, you will see all of your project files. From now on, whenever you make changes, you can push them using this simple workflow:

1.  **Add your changes:** `git add .`
2.  **Commit them:** `git commit -m "A message describing your changes"`
3.  **Push to GitHub:** `git push`
