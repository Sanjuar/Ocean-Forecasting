from flask import Blueprint, render_template, request, session, redirect, url_for, current_app
import pickle
import numpy as np
import mysql.connector
from config import DB_HOST, DB_USER, DB_PASSWORD, DB_NAME

# 💡 Define the Blueprint
ml = Blueprint("ml", __name__)

# ✅ Load ML model
try:
    with open("Oceanforcasting.pkl", "rb") as model_file:
        model = pickle.load(model_file)

    if not hasattr(model, "predict"):
        raise ValueError("❌ Loaded object is not a trained model!")

    print("✅ Model loaded successfully!")

except Exception as e:
    print(f"❌ Error loading model: {e}")
    model = None

# ✅ Database connection function
def get_db_connection():
    return mysql.connector.connect(
        host=DB_HOST,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME
    )

# ✅ Route: Show input form
@ml.route("/input_form", methods=["GET"])
def input_form():
    if "user_id" not in session:
        return redirect(url_for("auth.login"))
    return render_template("input_form.html", app=current_app)

# ✅ Route: Predict cyclone data
@ml.route("/predict", methods=["POST"])
def predict():
    if "user_id" not in session:
        return redirect(url_for("auth.login"))

    if model is None:
        return "❌ Model not loaded properly!", 500

    try:
        # 🔍 Extract form data
        sea_surface_temperature = float(request.form["sea_surface_temperature"])
        atmospheric_pressure = float(request.form["atmospheric_pressure"])
        humidity = float(request.form["humidity"])
        wind_shear = float(request.form["wind_shear"])
        vorticity = float(request.form["vorticity"])
        latitude = float(request.form["latitude"])
        ocean_depth = float(request.form["ocean_depth"])
        proximity_to_coastline = float(request.form["proximity_to_coastline"])
        pre_existing_disturbance = int(request.form["pre_existing_disturbance"])

        # 🧮 Prepare features for prediction
        input_features = np.array([[ 
            sea_surface_temperature,
            atmospheric_pressure,
            humidity,
            wind_shear,
            vorticity,
            latitude,
            ocean_depth,
            proximity_to_coastline,
            pre_existing_disturbance
        ]])

        # 🔮 Predict
        prediction = model.predict(input_features)
        predicted_result = float(prediction[0])

        db = get_db_connection()
        cursor = db.cursor()

        cursor.execute(
            "INSERT INTO oceanforcasting (Sea_Surface_Temperature, Atmospheric_Pressure, Humidity, Wind_Shear, Vorticity, Latitude, Ocean_Depth,                             Proximity_to_Coastline, Pre_existing_Disturbance, predicted_result) VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)",
            (
                sea_surface_temperature,
                atmospheric_pressure,
                humidity,
                wind_shear,
                vorticity,
                latitude,
                ocean_depth,
                proximity_to_coastline,
                pre_existing_disturbance,
                predicted_result
            )
        )

        db.commit()
        cursor.close()
        db.close()

        # ✅ Show prediction result
        return render_template("result.html", prediction=predicted_result)

    except Exception as e:
        return f"❌ Error processing request: {e}", 400


