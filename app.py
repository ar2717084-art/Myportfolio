from flask import Flask, render_template, request, redirect, session
import json
import os

# =========================
# APP CONFIG
# =========================

app = Flask(__name__)

app.secret_key = os.environ.get(
    "SECRET_KEY",
    "rehman-secret-key-2026"
)

# =========================
# BASE DIRECTORY
# =========================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

DATA_FILE = os.path.join(BASE_DIR, "data.json")
SETTINGS_FILE = os.path.join(BASE_DIR, "settings.json")


# =========================
# DEFAULT DATA
# =========================

DEFAULT_DATA = {
    "about_me": {
        "text": "I am Muhammad Rehman, passionate about AI, ML, and Web Development."
    },
    "skills": [],
    "projects": []
}

DEFAULT_SETTINGS = {
    "admin_password": "503090Cycle@"
}


# =========================
# HELPERS
# =========================

def ensure_files():

    # Create data.json
    if not os.path.exists(DATA_FILE):

        with open(DATA_FILE, "w") as f:
            json.dump(DEFAULT_DATA, f, indent=4)

    # Create settings.json
    if not os.path.exists(SETTINGS_FILE):

        with open(SETTINGS_FILE, "w") as f:
            json.dump(DEFAULT_SETTINGS, f, indent=4)


def load_data():

    ensure_files()

    try:

        with open(DATA_FILE, "r") as f:
            return json.load(f)

    except Exception as e:

        print("DATA LOAD ERROR:", e)

        return DEFAULT_DATA


def save_data(data):

    try:

        with open(DATA_FILE, "w") as f:
            json.dump(data, f, indent=4)

    except Exception as e:

        print("DATA SAVE ERROR:", e)


def load_settings():

    ensure_files()

    try:

        with open(SETTINGS_FILE, "r") as f:
            return json.load(f)

    except Exception as e:

        print("SETTINGS LOAD ERROR:", e)

        return DEFAULT_SETTINGS


def save_settings(settings):

    try:

        with open(SETTINGS_FILE, "w") as f:
            json.dump(settings, f, indent=4)

    except Exception as e:

        print("SETTINGS SAVE ERROR:", e)


# =========================
# PUBLIC ROUTES
# =========================

@app.route("/")
def home():

    data = load_data()

    return render_template(
        "index.html",
        data=data
    )


@app.route("/send-message", methods=["POST"])
def send_message():

    name = request.form.get("name", "").strip()
    email = request.form.get("email", "").strip()
    message = request.form.get("message", "").strip()

    print("\n========== NEW MESSAGE ==========")
    print(f"Name    : {name}")
    print(f"Email   : {email}")
    print(f"Message : {message}")
    print("=================================\n")

    return redirect("/#contact")


# =========================
# ADMIN LOGIN
# =========================

@app.route("/admin-login", methods=["POST"])
def admin_login():

    settings = load_settings()

    password = request.form.get("password", "").strip()

    if password == settings["admin_password"]:

        session["admin"] = True

        return redirect("/admin")

    return redirect("/admin")


@app.route("/logout")
def logout():

    session.clear()

    return redirect("/")


# =========================
# ADMIN PANEL
# =========================

@app.route("/admin")
def admin():

    if not session.get("admin"):

        return render_template("login.html")

    data = load_data()

    return render_template(
        "admin.html",
        data=data
    )


# =========================
# CHANGE PASSWORD
# =========================

@app.route("/change-password", methods=["POST"])
def change_password():

    if not session.get("admin"):

        return redirect("/admin")

    settings = load_settings()

    old_password = request.form.get(
        "old_password",
        ""
    ).strip()

    new_password = request.form.get(
        "new_password",
        ""
    ).strip()

    if old_password == settings["admin_password"]:

        settings["admin_password"] = new_password

        save_settings(settings)

    return redirect("/admin")


# =========================
# UPDATE ABOUT
# =========================

@app.route("/update-about", methods=["POST"])
def update_about():

    if not session.get("admin"):

        return redirect("/admin")

    data = load_data()

    about_text = request.form.get(
        "about",
        ""
    ).strip()

    data["about_me"]["text"] = about_text

    save_data(data)

    return redirect("/admin")


# =========================
# ADD SKILL
# =========================

@app.route("/add-skill", methods=["POST"])
def add_skill():

    if not session.get("admin"):

        return redirect("/admin")

    data = load_data()

    title = request.form.get(
        "title",
        ""
    ).strip()

    description = request.form.get(
        "description",
        ""
    ).strip()

    icon = request.form.get(
        "icon",
        "fa-solid fa-code"
    ).strip()

    skill = {
        "title": title,
        "description": description,
        "icon": icon
    }

    data["skills"].append(skill)

    save_data(data)

    return redirect("/admin")


# =========================
# DELETE SKILL
# =========================

@app.route("/delete-skill/<int:index>")
def delete_skill(index):

    if not session.get("admin"):

        return redirect("/admin")

    data = load_data()

    if 0 <= index < len(data["skills"]):

        data["skills"].pop(index)

        save_data(data)

    return redirect("/admin")


# =========================
# ADD PROJECT
# =========================

@app.route("/add-project", methods=["POST"])
def add_project():

    if not session.get("admin"):

        return redirect("/admin")

    data = load_data()

    title = request.form.get(
        "title",
        ""
    ).strip()

    description = request.form.get(
        "description",
        ""
    ).strip()

    github = request.form.get(
        "github",
        ""
    ).strip()

    icon = request.form.get(
        "icon",
        "fa-solid fa-folder"
    ).strip()

    project = {
        "title": title,
        "description": description,
        "github": github,
        "icon": icon
    }

    data["projects"].append(project)

    save_data(data)

    return redirect("/admin")


# =========================
# DELETE PROJECT
# =========================

@app.route("/delete-project/<int:index>")
def delete_project(index):

    if not session.get("admin"):

        return redirect("/admin")

    data = load_data()

    if 0 <= index < len(data["projects"]):

        data["projects"].pop(index)

        save_data(data)

    return redirect("/admin")


# =========================
# ERROR HANDLER
# =========================

@app.errorhandler(404)
def page_not_found(error):

    return render_template("index.html"), 404


# =========================
# MAIN
# =========================

if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )