# XionChat - AI Chatbot Assistant

## Project Overview

**XionChat** is a minimalistic AI chatbot built using **Express.js** and **Next.js**, powered by **MiniMax-M2** model from [Hugging Face](https://huggingface.co/MiniMaxAI/MiniMax-M2). The chatbot represents **Xionco**, a modern furniture and lifestyle brand, providing users with warm and elegant conversational experiences about design, aesthetics, and living inspiration.

This project demonstrates API integration with Hugging Face's Inference API, handling user queries, and displaying formatted responses using Markdown rendering for better readability.

---

## Features

* **Chat with AI Assistant:** Communicate with the Xionco Assistant for design, interior, and lifestyle recommendations.
* **Markdown Response Rendering:** Replies are neatly formatted using Markdown for a clean chat layout.
* **Express.js Backend API:** Manages user chat requests and interacts with Hugging Face API securely.
* **Next.js Frontend UI:** Provides a sleek, responsive interface for user-AI conversations.
* **No Database Required:** Stateless chatbot relying on Hugging Face API responses.

---

## Screenshots

Here are some screenshots of the application:

![Admin Pembelian Page](img/img4.png)
![Admin Pembelian Page](img/img5.png)

## Technologies Used

### Backend

* **Node.js:** JavaScript runtime environment.
* **Express.js:** Backend web framework for routing and API handling.
* **CORS:** Middleware for enabling Cross-Origin Resource Sharing.
* **@huggingface/inference:** Official Hugging Face API client for Node.js.
* **dotenv:** For managing environment variables securely.

### Frontend

* **Next.js:** React-based framework for building modern frontend interfaces.
* **React Markdown:** For rendering chat replies with Markdown formatting.
* **remark-gfm:** A GFM (GitHub Flavored Markdown) plugin for `react-markdown`.
* **Tailwind CSS:** Utility-first CSS framework for styling and responsiveness.

---

## Setup and Installation

### Prerequisites

* Node.js (LTS version recommended)
* npm or Yarn package manager
* Hugging Face Account with access token (for `HF_TOKEN`)

### 1. Backend Setup

1. Navigate to backend directory:

   ```bash
   cd backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` file:

   ```bash
   HF_TOKEN=your_huggingface_api_token_here
   ```

4. Start backend server:

   ```bash
   npm start
   ```

   The backend runs at: **[http://localhost:5000](http://localhost:5000)**

---

### 2. Frontend Setup

1. Navigate to frontend directory:

   ```bash
   cd frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create `.env.local` file:

   ```bash
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. Run development server:

   ```bash
   npm run dev
   ```

   The frontend runs at: **[http://localhost:3000](http://localhost:3000)**

---

## Usage

1. Open your browser and go to `http://localhost:3000`.
2. Type any question or message related to **design, furniture, or lifestyle**.
3. The AI Assistant (Xionco Assistant) will respond in an elegant and contextual tone.

---

## Example Interaction

**User:**

> What’s the best furniture setup for a minimalist living room?

**Xionco Assistant:**

> A minimalist living room thrives on open space, neutral tones, and thoughtful placement. Choose a low-profile sofa with textured fabrics, pair it with a wooden center table, and add one sculptural lamp for visual balance.

---

## Environment Variables

| Variable              | Description                                       |
| --------------------- | ------------------------------------------------- |
| `HF_TOKEN`            | Hugging Face API access token for MiniMaxAI model |
| `NEXT_PUBLIC_API_URL` | Base URL for backend API (used in frontend)       |

---