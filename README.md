# 📍 R.A.D.A.R (Roadway Anomaly Detection & Reporting)

> A comprehensive full-stack civic-tech platform for reporting and tracking roadway anomalies, providing a modern, responsive, and community-driven experience.

## 🧐 About the Project

**R.A.D.A.R** is designed to build a scalable, industry-ready civic reporting platform that empowers citizens to easily report infrastructure issues and enhance engagement with local authorities.

The platform serves as a bridge between the community and the administration, allowing for real-time reporting of potholes, broken streetlights, and other infrastructure hazards.

## ✨ Key Features

* **User Authentication:** Secure sign-up and login using JWT for both citizens and administrators.
* **Community Reporting:** Submit issues with photos, descriptions, and precise geo-location data.
* **Crowd Validation:** A voting system where nearby users can validate or flag reports to reduce duplicates and false entries.
* **AI-Based Moderation:** Lightweight AI integration to flag NSFW images or toxic descriptions for admin review.
* **Interactive Map:** Visualizes active and resolved cases for better tracking.
* **Admin Dashboard:** Dedicated panel for authorities to review, manage, and resolve reported issues.

## 🛠 Tech Stack

### Frontend
* **React:** For building a dynamic user interface.
* **Tailwind CSS:** For modern, responsive styling.

### Backend
* **Node.js & Express.js:** RESTful APIs for handling reporting, validation, and admin tools.
* **JWT:** For secure, role-based access control.

### Database
* **MongoDB:** Stores users, geo-tagged reports, validations, and AI flags.
* **Geospatial Queries:** Enables fast map updates and location-based data retrieval.

### Tools
* **Git & GitHub:** Version control and collaboration.
* **Postman:** API testing and debugging.

## 🏗 Architecture

The project adopts the **MVC (Model-View-Controller)** pattern to separate models, controllers, and routes, ensuring a clear structure and easier maintenance.

* **Models:** Database schemas & logic.
* **Controllers:** Business logic & API responses.
* **Routes:** Organized REST endpoints.

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites
* Node.js
* MongoDB

## 🔮 Future Enhancements

* **AI Severity Scoring:** Smart prioritization based on image analysis.
* **Push Notifications:** Alerts for report status updates.
* **Multi-language Support:** To reach a broader audience.
* **Performance Optimization:** Scaling for large-scale city deployments.

## 👤 Author

**Khushdeep Sharma**
