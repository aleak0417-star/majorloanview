# Steps to Push Your Code to GitHub

This file contains the exact commands you need to run in your terminal to get your project code into your GitHub repository. Run them one by one.

### Correct Repository URL
`https://github.com/monkeyDluffitaro/Loanview.git`

---

### Step-by-Step Commands

1.  **Initialize a new Git repository.** (Only run this once if you haven't already).
    ```bash
    git init -b main
    ```

2.  **Remove any old, incorrect remote URLs.** This is to make sure you're pointing to the right repository.
    ```bash
    git remote remove origin
    ```

3.  **Add the correct remote URL.** This connects your local repository to your `Loanview` repository on GitHub.
    ```bash
    git remote add origin https://github.com/monkeyDluffitaro/Loanview.git
    ```

4.  **Add all your files to be tracked.**
    ```bash
    git add .
    ```

5.  **Create a commit to save your changes.**
    ```bash
    git commit -m "feat: Initial commit of LoanView application"
    ```

6.  **Push your code to GitHub.** This is the final step to upload your files.
    ```bash
    git push -u origin main
    ```

---

### Authentication: If You Get a Password Error

When you run `git push`, you will be asked for a username and password.

-   **Username:** `monkeyDluffitaro`
-   **Password:** **Do NOT use your GitHub password.** You must use a **Personal Access Token (PAT)**.

If you are still getting an `Authentication failed` error, it is because your environment is not providing the correct token. Please double-check that you have created a Personal Access Token on GitHub with the `repo` scope and are pasting it into the password prompt in your terminal.