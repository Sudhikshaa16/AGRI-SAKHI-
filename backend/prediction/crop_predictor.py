def predict_crop(soil, rainfall, temperature):

    soil = soil.lower()

    # Simple AI rule model
    if soil == "clay" and rainfall > 150 and temperature > 25:
        return "Rice"

    elif soil == "loamy" and temperature > 20:
        return "Wheat"

    elif soil == "sandy" and rainfall < 100:
        return "Millet"

    elif rainfall > 200:
        return "Sugarcane"

    else:
        return "Maize"