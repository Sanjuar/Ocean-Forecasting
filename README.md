# Ocean-Forecasting

 ## **1. PROJECT OVERVIEW**
**1.1 Objective**
- The Ocean Cyclone Prediction System is a web-based application that uses Machine Learning to predict the likelihood of cyclone formation based on various oceanic and atmospheric parameters.

## **1.3 Key Features**
**Feature	Description**
- **User Authentication**  	Secure login and registration system
- **ML-based Prediction**  	Logistic Regression model for cyclone prediction
- **Live Weather Data**	    Real-time weather information via OpenWeatherMap API
- **Ocean News Feed**	      Latest marine news via GNews API
- **Data Storage**	         All predictions saved to MySQL database

## **2. SYSTEM ARCHITECTURE**
**2.1 Architecture Diagram** 

  ┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                        │
└─────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────┐
│                      FLASK WEB SERVER                       │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐ │
│  │  Routes/    │  │  Templates/ │  │  Static/            │ │
│  │  auth.py    │  │  HTML Files │  │  CSS/JS/Images      │ │
│  │  ml.py      │  │             │  │                     │ │
│  └─────────────┘  └─────────────┘  └─────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                                    │
            ┌───────────────────────┼───────────────────────┐
            ▼                       ▼                       ▼
┌───────────────────┐   ┌───────────────────┐   ┌───────────────────┐
│    MYSQL DATABASE │   │   ML MODEL (.pkl) │   │   EXTERNAL APIS   │
│    - users        │   │   Logistic        │   │   - OpenWeather   │
│    - predictions  │   │   Regression      │   │   - GNews API     │
└───────────────────┘   └───────────────────┘   └───────────────────┘


## **4. DATABASE DESIGN**
**4.1 ER Diagram**

┌─────────────────┐         ┌─────────────────────────┐
│     users       │         │   oceanforcasting       │
├─────────────────┤         ├─────────────────────────┤
│ id (PK)         │         │ id (PK)                 │
│ username        │         │ Sea_Surface_Temperature │
│ email (UNIQUE)  │         │ Atmospheric_Pressure    │
│ password        │         │ Humidity                │
└─────────────────┘         │ Wind_Shear              │
                            │ Vorticity               │
                            │ Latitude                │
                            │ Ocean_Depth             │
                            │ Proximity_to_Coastline  │
                            │ Pre_existing_Disturbance│
                            │ predicted_result        │
                            └─────────────────────────┘




## **6. PROJECT STRUCTURE** 

Ocean-Cyclone-Prediction/
│
├── app.py                      # Main Flask application entry point
├── config.py                   # Configuration settings
├── schema.sql                  # Database schema definition
├── Oceanforcastingg.pkl        # Trained ML model
│
├── routes/                     # Route handlers
│   ├── __init__.py
│   ├── auth.py                 # Authentication routes
│   └── ml.py                   # ML prediction routes
│
├── templates/                  # HTML templates
│   ├── home.html               # Homepage
│   ├── about.html              # About page
│   ├── input_form.html         # Data input form
│   ├── result.html             # Prediction result page
│   ├── login.html              # Login page
│   ├── signup.html             # Registration page
│   ├── forgot.html             # Password reset
│   ├── weather.html            # Weather information
│   └── new.html                # News feed
│
├── static/                     # Static assets
│   ├── website.css             # Homepage styles
│   ├── about.css               # About page styles
│   ├── style2.css              # Input form styles
│   ├── result.css              # Results page styles
│   ├── stylelogin.css          # Login page styles
│   ├── signup.css              # Signup page styles
│   ├── forgot.css              # Forgot password styles
│   ├── new.css                 # News page styles
│   ├── weather.css             # Weather page styles
│   ├── website.js              # Homepage scripts
│   ├── new.js                  # News API integration
│   ├── weather.js              # Weather API integration
│   └── assets/                 # Images and videos
│       ├── logo1.jpg
│       ├── ocean4.jpg
│       ├── ocean6.jpg
│       ├── ocean10.jpg
│       ├── ocean2.jpeg
│       └── 1918465-uhd_3840_2160_24fps.mp4
│

                            

                            
