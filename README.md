
***

# 🏡 AI Interior Design Generator

An AI-powered web application that instantly transforms user-uploaded room photos into stunning new architectural styles using Google's Gemini multimodal AI.

Users can upload a photo of their current space, select a room type, and choose a design aesthetic (such as Minimalist, Modern, or Luxury). The application generates a photorealistic visual redesign of the room alongside a curated text analysis explaining the new furniture, color palette, and lighting changes.

## ✨ Features

* **Instant Room Transformation:** Upload any room photo and redesign it in seconds.
* **Customizable Styles:** Choose from various room types (Living Room, Bedroom, Kitchen, Office) and aesthetics (Minimalist, Luxury, Modern, Industrial).
* **AI Design Analysis:** Get a concise, AI-generated summary of the architectural and decor changes.
* **Responsive UI:** A sleek, modern, and fully responsive user interface with smooth animations.

## 🛠️ Technologies Used

This project is built with modern web technologies:
* **Frontend Framework:** React 18
* **Build Tool:** Vite
* **Language:** TypeScript
* **Styling:** Tailwind CSS
* **AI Integration:** Google Gemini API (@google/genai SDK)
* **Image Generation:** gemini-2.5-flash-image
* **Text Analysis:** gemini-3-flash-preview
* **Animations:** Motion for React (Framer Motion)
* **Icons:** Lucide React

## 🚀 How to Run the Project Locally

Follow these step-by-step instructions to get the project running on your local machine.

### Prerequisites

Before you begin, ensure you have the following installed:
* Node.js (v18 or higher) - Download here
* A Google Gemini API Key - Get one for free from Google AI Studio

### Step 1: Clone or Download the Repository

If you have Git installed, clone the repository. Otherwise, download the ZIP file and extract it.
```bash
git clone <your-repository-url>
cd interior_design
```

### Step 2: Install Dependencies

Open your terminal, ensure you are in the project folder (`interior_design`), and run the following command to install all required packages:
```bash
npm install
```

### Step 3: Set Up Environment Variables

The application needs your Gemini API key to generate images and text.
In the root folder of your project, create a new file named exactly `.env`
Open the `.env` file and add your API key like this:
```env
GEMINI_API_KEY=your_actual_api_key_here
```
*(Note: Do not put quotes around the API key)*

### Step 4: Start the Development Server

Run the following command to start the app:
```bash
npm run dev
```

### Step 5: Open in Browser

Once the server starts, your terminal will display a local URL (usually `http://localhost:5173` or `http://localhost:3000`).
Ctrl + Click (or Cmd + Click on Mac) the link in your terminal, or copy and paste it into your web browser.

Upload an image, select your preferences, and click **Generate Design!**

***

