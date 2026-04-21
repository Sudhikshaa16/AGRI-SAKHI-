import os
import pandas as pd
from sklearn.tree import DecisionTreeClassifier
import joblib
from sklearn.preprocessing import LabelEncoder

# ✅ CREATE FOLDER
os.makedirs("backend/models", exist_ok=True)

# Load dataset
df = pd.read_csv("datasets/fertilizer_dataset.csv")

# Clean column names (important)
df.columns = df.columns.str.strip()

# Encode categorical columns
soil_encoder = LabelEncoder()
crop_encoder = LabelEncoder()

df["Soil Type"] = soil_encoder.fit_transform(df["Soil Type"])
df["Crop Type"] = crop_encoder.fit_transform(df["Crop Type"])

# Features & target
X = df[[
    "Temparature",
    "Humidity",
    "Moisture",
    "Soil Type",
    "Crop Type",
    "Nitrogen",
    "Potassium",
    "Phosphorous"
]]

y = df["Fertilizer Name"]

# Train model
model = DecisionTreeClassifier()
model.fit(X, y)

# ✅ SAVE EVERYTHING CORRECTLY
joblib.dump(model, "backend/models/fertilizer_model.pkl")
joblib.dump(soil_encoder, "backend/models/soil_encoder.pkl")
joblib.dump(crop_encoder, "backend/models/crop_encoder.pkl")

print("✅ Fertilizer model trained & saved successfully")