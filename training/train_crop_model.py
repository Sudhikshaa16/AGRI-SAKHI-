import os
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib

# ✅ CREATE FOLDER IF NOT EXISTS
os.makedirs("backend/models", exist_ok=True)

# Load dataset
df = pd.read_csv("datasets/crop_dataset.csv")

X = df.drop("label", axis=1)
y = df["label"]

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

model = RandomForestClassifier()
model.fit(X_train, y_train)

# ✅ SAVE INSIDE BACKEND
joblib.dump(model, "backend/models/crop_model.pkl")

print("✅ Crop model trained & saved successfully")