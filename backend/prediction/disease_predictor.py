from PIL import Image
import random

def predict_disease(image_path):

    image = Image.open(image_path)

    diseases = [
        "Healthy Leaf",
        "Leaf Blight",
        "Bacterial Spot",
        "Powdery Mildew",
        "Rust Disease"
    ]

    result = random.choice(diseases)

    return result