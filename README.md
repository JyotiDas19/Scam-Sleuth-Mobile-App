
# 🛡️ Scam Sleuth – Mobile Application
### Your Smart Companion for Detecting Online Scams and Cyber Threats

![React Native](https://img.shields.io/badge/React_Native-0.76.7-61DAFB?logo=react&logoColor=black)
![Expo](https://img.shields.io/badge/Expo-52.0.25-000020?logo=expo&logoColor=white)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![Axios](https://img.shields.io/badge/Axios-1.7.9-5A29E4?logo=axios&logoColor=white)
![Python](https://img.shields.io/badge/Python-Flask-3776AB?logo=python&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)

**Scam Sleuth Mobile** is a mobile cybersecurity application designed to help users identify potential online scams, phishing attempts, suspicious SMS messages, and other digital threats.

Built using React Native and Expo, the application brings multiple cybersecurity utilities into a single mobile platform, allowing users to access security analysis tools conveniently from their smartphones.

The application integrates with backend services built using Node.js, Express.js, MongoDB, and Python Flask to deliver authentication and cybersecurity analysis functionalities.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Application Architecture](#-application-architecture)
- [Project Structure](#-project-structure)
- [Installation and Setup](#-installation-and-setup)
- [Backend Configuration](#-backend-configuration)
- [API Integration](#-api-integration)
- [Running the Application](#-running-the-application)
- [Android Build](#-android-build)
- [Future Enhancements](#-future-enhancements)
- [Disclaimer](#-disclaimer)

---

## 🚀 Overview

With the increasing number of online scams, phishing attacks, fraudulent messages, and suspicious websites, cybersecurity awareness has become increasingly important.

Scam Sleuth Mobile aims to make cybersecurity tools more accessible through a dedicated mobile application.

The application provides multiple cybersecurity utilities to help users:

- Identify potentially fraudulent messages.
- Analyse suspicious SMS content.
- Inspect email content for potential security threats.
- Encode and decode URLs.
- Retrieve DNS records for domain inspection.
- Decode GIF images.
- Learn about online safety through cybersecurity guidelines.

The application also incorporates user authentication, personalized user experiences, and dedicated screens for different cybersecurity functionalities.

---

## ✨ Features

### 🔐 1. User Authentication

The application provides user authentication through a dedicated Node.js and Express backend.

- User registration and login functionality.
- Input validation for registration details.
- Password hashing using bcryptjs.
- Secure password comparison during login.
- MongoDB Atlas integration for user data storage.
- Duplicate email detection during registration.
- User profile retrieval using registered email addresses.
- User context management.

### 🎣 2. Phishing Detection

- Analyse potentially suspicious email content.
- Help identify phishing-related patterns.
- Assist users in recognizing potentially fraudulent online activities.

### 📱 3. Smishing Detection

- Analyse suspicious SMS messages.
- Identify potential SMS-based scams.
- Promote awareness of fraudulent text messages.

### 🔗 4. URL Encoder & Decoder

- Encode URLs into URL-safe encoded representations.
- Decode encoded URLs into their original format.
- Simplify URL inspection and analysis.

### 🌐 5. DNS Record Lookup

Provides multiple DNS-related utilities for domain inspection.

| Tool | Description |
|---|---|
| CAA Record Checker | Retrieves Certificate Authority Authorization records. |
| SOA Record Checker | Retrieves Start of Authority records. |
| PTR Record Checker | Performs reverse DNS lookups. |

### 📧 6. Email Safety Analysis

- Dedicated email analysis interface.
- Provides a screen for email-related security inspection.

### 🖼️ 7. GIF Decoder

- Dedicated GIF decoding interface.
- Provides access to GIF decoding functionality within the mobile application.

### 📚 8. Cybersecurity Guidelines

- Provides information about safer internet usage.
- Promotes cybersecurity awareness.
- Helps users understand common online threats.

### 🔔 9. Notifications

- Dedicated notification interface.
- Provides a section for notification-related information.

### 📩 10. Contact Us

- Dedicated contact screen.
- Provides an interface for users to access contact-related functionality.

### ℹ️ 11. About Us & FAQs

- About Us section containing application information.
- Frequently Asked Questions section.
- Helps users understand the application's purpose and functionalities.

---

## 🛠️ Technology Stack

Scam Sleuth Mobile uses a component-based architecture built with React Native and Expo, supported by dedicated authentication and security-analysis backend services.

### Mobile Application

| Technology | Version | Purpose |
|---|---|---|
| React Native | 0.76.7 | Cross-platform mobile development |
| React | 18.3.1 | Component-based UI development |
| Expo | 52.0.25 | Mobile development framework |
| JavaScript | ES6+ | Application logic |
| Axios | 1.7.9 | HTTP requests and API integration |
| Metro | Expo-managed | JavaScript bundling |

### Navigation & State Management

| Technology | Purpose |
|---|---|
| React Navigation | Mobile application navigation |
| React Navigation Drawer | Drawer-based navigation |
| React Navigation Stack | Stack-based navigation |
| React Navigation Native Stack | Native stack navigation |
| React Context API | User state management |
| AsyncStorage | Local data persistence |

### UI & Native Modules

| Technology | Purpose |
|---|---|
| Expo Linear Gradient | Gradient backgrounds |
| React Native Linear Gradient | Native gradient styling |
| React Native Vector Icons | Icon integration |
| Expo Font | Custom font loading |
| Playfair Display | Custom typography |
| React Native Reanimated | Animations |
| React Native Gesture Handler | Gesture interactions |
| React Native Safe Area Context | Safe area management |
| React Native Screens | Native screen optimization |
| Expo Clipboard | Clipboard functionality |
| Expo Document Picker | Document selection |
| Expo File System | File system operations |
| React Native Picker | Selection components |

### Authentication Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| bcryptjs | Password hashing |
| CORS | Cross-origin resource sharing |
| Body-parser | Request body parsing |

### Security Analysis Backend

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| Flask | Web framework for cybersecurity analysis |

### Development & Deployment Tools

- Visual Studio Code
- Expo CLI / Expo tooling
- Android Studio
- Android SDK
- Expo EAS Build
- Git and GitHub
- Postman

---

## 🏗️ Application Architecture

Scam Sleuth Mobile follows a component-based architecture that separates the user interface, navigation, state management, API communication, authentication, and cybersecurity analysis.

```text
                    ┌──────────────────────┐
                    │         User         │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   Mobile Application │
                    │   React Native +     │
                    │        Expo          │
                    └──────────┬───────────┘
                               │
             ┌─────────────────┼─────────────────┐
             │                 │                 │
             ▼                 ▼                 ▼
      ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
      │ Components  │   │   Context   │   │    Pages    │
      │             │   │             │   │             │
      │ Reusable UI │   │ User State  │   │ App Screens │
      └─────────────┘   └─────────────┘   └─────────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │   API Integration    │
                    │       Axios          │
                    └──────────┬───────────┘
                               │
                 ┌─────────────┴─────────────┐
                 │                           │
                 ▼                            ▼
      ┌────────────────────┐      ┌────────────────────┐
      │ Authentication     │      │ Security Analysis  │
      │ Backend            │      │ Backend            │
      │                    │      │                    │
      │ Node.js + Express  │      │ Python + Flask     │
      └──────────┬─────────┘      └────────────────────┘
                 │
                 ▼
      ┌────────────────────┐
      │   MongoDB Atlas    │
      │                    │
      │  User Database     │
      └────────────────────┘
```

**Architecture Components:**

1. React Native provides the mobile user interface.
2. Expo supports mobile application development and execution.
3. React Navigation manages navigation between application screens.
4. Reusable components organize the user interface.
5. React Context API manages user-related application state.
6. Axios handles communication between the mobile application and backend APIs.
7. Node.js and Express.js provide authentication services.
8. MongoDB Atlas stores registered user information.
9. Python Flask provides cybersecurity analysis and DNS-related API services.

---

## 📂 Project Structure

The project follows a modular folder structure to organize mobile screens, reusable components, state management, API services, and backend functionality.

```text
Scam-Sleuth-Mobile/
│
├── .vscode/
│   └── settings.json
│
├── android/
│   ├── app/
│   ├── gradle/
│   │   └── wrapper/
│   ├── .gitignore
│   ├── build.gradle
│   ├── gradle.properties
│   ├── gradlew
│   ├── gradlew.bat
│   └── settings.gradle
│
├── assets/
│
├── backend/
│   ├── .gitignore
│   ├── connection.js
│   ├── package.json
│   └── package-lock.json
│
├── components/
│   ├── AboutUs.js
│   ├── ContactUs.js
│   ├── FAQ.js
│   ├── businessUsage.js
│   ├── features.js
│   ├── headerDash.js
│   ├── home.js
│   ├── login.js
│   ├── notification.js
│   ├── personalUsage.js
│   ├── signup.js
│   └── welcome.js
│
├── context/
│   └── userContext.js
│
├── pages/
│   ├── CAA.js
│   ├── GIF.js
│   ├── PTR.js
│   ├── SOA.js
│   ├── emailBody.js
│   ├── phishing.js
│   ├── smishing.js
│   └── url-encoding.js
│
├── server/
│   ├── app.py
│   └── requirements.txt
│
├── services/
│   └── api.js
│
├── .gitignore
├── App.js
├── app.json
├── eas.json
├── index.js
├── metro.config.js
├── package.json
└── package-lock.json
```

---

## ⚙️ Installation and Setup

Follow these steps to run Scam Sleuth Mobile locally.

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- Python 3
- Android Studio
- Android SDK
- Expo development build
- Git
- Visual Studio Code (recommended)

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>

cd Scam-Sleuth-Mobile
```

### 2. Install Mobile Application Dependencies

Navigate to the project root directory:

```bash
npm install
```

This installs the required React Native, Expo, navigation, and other application dependencies.

### 3. Setup the Python Flask Backend

Navigate to the server directory:

```bash
cd server
```

Install the Python dependencies:

```bash
pip install -r requirements.txt
```

---

## 🔧 Backend Configuration

Scam Sleuth Mobile integrates with two separate backend services.

### 1. Authentication Backend

The authentication backend is implemented using Node.js, Express.js, and MongoDB Atlas.

It provides:

- User registration.
- User login.
- Password hashing and verification.
- User information retrieval.

The backend uses Mongoose for MongoDB interaction and bcryptjs for password hashing.

### 2. Security Analysis Backend

The security analysis backend is implemented using Python Flask.

It provides API endpoints for:

- Phishing analysis.
- Smishing analysis.
- PTR record lookup.
- SOA record lookup.
- CAA record lookup.
- URL encoding.
- URL decoding.

---

## 🔗 API Integration

Scam Sleuth Mobile communicates with backend services through API integration.

### Security Analysis API

The security-analysis API service is centralized in:

```text
services/api.js
```

The current Flask API base URL is:

```javascript
const API_BASE_URL =
  "https://scam-sleuth-server.onrender.com";
```

### Security Analysis API Endpoints

| Functionality | HTTP Method | API Endpoint |
|---|---|---|
| PTR Lookup | POST | `/api/ptr` |
| Smishing Analysis | POST | `/api/smishing_analyse` |
| Phishing Analysis | POST | `/api/phishing_analyze` |
| SOA Record Lookup | POST | `/api/query-soa` |
| CAA Record Lookup | POST | `/api/query-caa` |
| URL Encoding | POST | `/api/encode` |
| URL Decoding | POST | `/api/decode` |

### API Request Examples

**PTR Lookup**

```json
{
  "input": "example.com",
  "isIp": false
}
```

**Smishing Analysis**

```json
{
  "message": "Suspicious SMS content"
}
```

**Phishing Analysis**

```json
{
  "emailContent": "Email content to analyse"
}
```

**SOA Record Lookup**

```json
{
  "domain": "example.com"
}
```

**CAA Record Lookup**

```json
{
  "domain": "example.com"
}
```

**URL Encoding**

```json
{
  "url": "https://example.com",
  "safe_chars": ""
}
```

**URL Decoding**

```json
{
  "url": "https%3A%2F%2Fexample.com"
}
```

The API service uses Axios POST requests and returns the backend response to the respective application screens.

### Authentication API

The authentication backend provides the following endpoints:

| Functionality | HTTP Method | Endpoint |
|---|---|---|
| User Registration | POST | `/api/signup` |
| User Login | POST | `/api/login` |
| Retrieve User | GET | `/api/user/:email` |

#### User Registration

The signup endpoint accepts the following user information:

```json
{
  "name": "User Name",
  "email": "user@example.com",
  "contact": "1234567890",
  "password": "your_password"
}
```

The backend validates the submitted information, checks for existing users, hashes the password using bcryptjs, and stores the user information in MongoDB Atlas.

#### User Login

The login endpoint accepts:

```json
{
  "email": "user@example.com",
  "password": "your_password"
}
```

The backend validates the credentials by comparing the submitted password with the stored password hash.

#### Retrieve User Information

The user retrieval endpoint:

```text
GET /api/user/:email
```

Retrieves user information based on the registered email address.

The backend returns the user's name and email address when the user is found.

---

## ▶️ Running the Application

Scam Sleuth Mobile uses Expo Development Builds.

### 1. Start the Flask Backend

Open a terminal:

```bash
cd server

pip install -r requirements.txt

python app.py
```

The Flask server will run according to the configuration in `app.py`.

### 2. Configure the API URL for Local Testing

Open:

```text
services/api.js
```

Replace the deployed Flask API URL with your local backend address if you are testing locally:

```javascript
const API_BASE_URL = "http://YOUR_LOCAL_IP:5000";
```

Make sure your smartphone and computer are connected to the same network.

### 3. Start the Expo Development Server

Open another terminal in the project root:

```bash
npm start
```

This executes:

```bash
expo start --dev-client
```

### 4. Run on Android

Make sure an Android emulator is running or an Android device is connected with USB debugging enabled.

Execute:

```bash
npm run android
```

This executes:

```bash
expo run:android
```

The application will be built and launched on the Android device or emulator.

### 5. Run on iOS

On a macOS development environment with the required iOS tooling:

```bash
npm run ios
```

### 6. Run on Web

To launch the web version of the mobile project:

```bash
npm run web
```

---

## 📱 Android Build

The project uses Expo Application Services (EAS) to generate Android application builds.

### EAS Configuration

The project includes an EAS preview build configuration.

| Configuration | Value |
|---|---|
| Platform | Android |
| Build Profile | Preview |
| Build Type | APK |
| Distribution | Internal |
| Build Image | Latest |

### Generate an Android APK

Log in to Expo:

```bash
npx eas-cli login
```

Build the Android application:

```bash
npx eas-cli build --platform android --profile preview
```

EAS will generate an Android APK that can be downloaded and installed on compatible Android devices.

---

## 🔮 Future Enhancements

Potential improvements for future versions include:

- Enhanced phishing and smishing detection.
- AI/ML-based threat analysis.
- Real-time malicious URL reputation checks.
- Advanced email security analysis.
- Detailed security analysis reports.
- Improved mobile dashboard experience.
- Additional cybersecurity utilities.
- Enhanced notification functionality.
- Improved application performance.
- Expanded iOS platform support.

---

## 🎯 Project Objective

The primary objective of Scam Sleuth Mobile is to make cybersecurity awareness and threat analysis more accessible to smartphone users.

By bringing multiple cybersecurity utilities into a single mobile application, Scam Sleuth aims to help users recognize potential online threats, understand suspicious digital content, and develop safer internet practices.

---

## ⚠️ Disclaimer

Scam Sleuth is an educational and informational cybersecurity project.

The analysis results provided by the application should not be considered a guarantee that any URL, message, email, or digital content is completely safe.

Users should always exercise caution when interacting with unfamiliar websites, messages, emails, and digital resources.

---

## 👨‍💻 Developed With

**Scam Sleuth Mobile** — A Mobile Cybersecurity Application.

Built using React Native, Expo, JavaScript, Axios, Node.js, Express.js, MongoDB, and Python Flask.

⭐ If you find this project interesting, consider giving the repository a star!
