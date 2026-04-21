def predict_fertilizer(crop, soil):

    crop = crop.lower()
    soil = soil.lower()

    if crop == "rice":

        if soil == "clay":
            return "Urea + NPK (20:10:10)"

        else:
            return "NPK + Organic Compost"

    elif crop == "wheat":
        return "DAP + Potash"

    elif crop == "maize":
        return "Nitrogen-rich fertilizer"

    else:
        return "Organic compost + biofertilizer"