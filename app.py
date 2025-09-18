from flask import Flask, render_template, session
from routes.auth import auth
from routes.ml import ml
import config

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("home.html")
    
@app.route("/about")
def about():
    return render_template("about.html")
    
@app.route("/new")
def new():
    return render_template("new.html")

@app.route("/weather")
def weather():
    return render_template("weather.html")

app.secret_key = config.SECRET_KEY

# Register Blueprints
app.register_blueprint(auth, url_prefix="/auth")
app.register_blueprint(ml, url_prefix="/ml")

if __name__ == "__main__":
    app.run(host="0.0.0.0", debug=True, port=5003)