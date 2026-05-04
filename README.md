# 🧠 Smart Brain - Face Recognition App

Hey! This is **Smart Brain**, a fun full-stack project that uses the power of AI to detect faces in your images. Just paste a link, and watch the magic happen! ✨

## 🌟 What's the Vibe?

Built with a modern stack, this app lets you:

- **Register & Sign In**: Keep track of your face-detecting streaks.
- **AI Face Detection**: Powered by the Clarifai API.
- **Real-time Updates**: See your "entry count" go up every time you process an image.

## 📸 See it in Action

### 1. The Welcome Mat (Login & SignUp)

Clean, simple, and ready for you.
![Login Page](Media/login_page.png)
![SignUp Page](Media/signUp_page.png)

### 2. The Command Center (Main App)

The place where the magic (and math) happens. Paste an image URL and let the AI draw the boxes.
![Main Page](Media/main_page.png)

---

## 🛠️ Under the Hood

Keeping it professional but snappy:

- **Frontend**: React 19 + Vite 8
- **Styling**: Tailwind CSS 4
- **Backend**: Node.js + Express 5
- **Database**: PostgreSQL + Knex.js
- **Animations**: `particles-bg` for that cool "cobweb" background.

---

## 🚀 Quick Setup

If you want to dive into the code:

1.  **Backend**: `cd Image_rec_api`, `npm install`, and set up your `.env`.
    ```
    DB_PASSWORD=your_postgresql_password
    CLARIFAI_PAT=your_clarifai_personal_access_token
    ```
2.  **Frontend**: `cd Image_rec`, `npm install`, and `npm run dev`.
