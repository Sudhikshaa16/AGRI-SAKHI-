import os
import json
import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# =========================
# CONFIG
# =========================
DATASET_PATH = "datasets/disease_dataset"   # your dataset path
IMG_SIZE = 224
BATCH_SIZE = 16
EPOCHS = 5

# =========================
# CREATE MODEL SAVE FOLDER
# =========================
os.makedirs("backend/models", exist_ok=True)

# =========================
# DATA PREPROCESSING
# =========================
train_datagen = ImageDataGenerator(
    rescale=1./255,
    validation_split=0.2   # 80% train, 20% validation
)

train_data = train_datagen.flow_from_directory(
    DATASET_PATH,
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="training"
)

val_data = train_datagen.flow_from_directory(
    DATASET_PATH,
    target_size=(IMG_SIZE, IMG_SIZE),
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="validation"
)

# =========================
# SAVE CLASS LABELS
# =========================
labels = train_data.class_indices
print("Class Labels:", labels)

with open("backend/models/disease_labels.json", "w") as f:
    json.dump(labels, f)

# =========================
# MODEL ARCHITECTURE
# =========================
model = tf.keras.models.Sequential([

    tf.keras.layers.Conv2D(32, (3,3), activation="relu", input_shape=(IMG_SIZE, IMG_SIZE, 3)),
    tf.keras.layers.MaxPooling2D(),

    tf.keras.layers.Conv2D(64, (3,3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),

    tf.keras.layers.Conv2D(128, (3,3), activation="relu"),
    tf.keras.layers.MaxPooling2D(),

    tf.keras.layers.Flatten(),

    tf.keras.layers.Dense(128, activation="relu"),
    tf.keras.layers.Dropout(0.3),

    tf.keras.layers.Dense(train_data.num_classes, activation="softmax")
])

# =========================
# COMPILE MODEL
# =========================
model.compile(
    optimizer="adam",
    loss="categorical_crossentropy",
    metrics=["accuracy"]
)

# =========================
# TRAIN MODEL
# =========================
model.fit(
    train_data,
    validation_data=val_data,
    epochs=EPOCHS
)

# =========================
# SAVE MODEL
# =========================
model.save("backend/models/disease_model.h5")

print("✅ Disease model trained & saved successfully")