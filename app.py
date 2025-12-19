from flask import Flask, render_template, request

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/ml-demo")
def ml_demo():
    return render_template("ml_demo.html")

if __name__ == "__main__":
    app.run(debug=True)
