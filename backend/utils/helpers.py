import os
from uuid import uuid4


# -------------------------
# Generate unique filename
# -------------------------

def generate_filename(extension="jpg"):

    return f"{uuid4()}.{extension}"


# -------------------------
# Save uploaded image
# -------------------------

def save_uploaded_image(file, folder):

    filename = generate_filename()

    path = os.path.join(folder, filename)

    with open(path, "wb") as f:
        f.write(file)

    return path


# -------------------------
# Format response
# -------------------------

def format_response(text):

    return {
        "response": text
    }