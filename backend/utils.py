import cv2
import numpy as np
import mediapipe as mp
import tensorflow as tf
from tensorflow.keras import layers, models

# =========================
# MODEL ARCHITECTURE (MATCH TRAINING)
# =========================
base_model = tf.keras.applications.MobileNetV2(
    input_shape=(128, 128, 3),
    include_top=False,
    weights='imagenet'
)

base_model.trainable = False

model = models.Sequential([
    layers.Input(shape=(128,128,3)),
    layers.Rescaling(1./255),

    base_model,

    layers.GlobalAveragePooling2D(),

    layers.Dense(256),
    layers.BatchNormalization(),
    layers.Activation('relu'),
    layers.Dropout(0.4),

    layers.Dense(128),
    layers.Dropout(0.3),
    layers.Activation('relu'),

    layers.Dense(36, activation='softmax')
])

# =========================
# LOAD WEIGHTS (SAFE WAY)
# =========================
model.load_weights("model/sign_model.h5")


# =========================
# CLASS NAMES
# =========================
class_names = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']   # ⚠️ UPDATE THIS


# =========================
# MEDIAPIPE SETUP
# =========================
mp_hands = mp.solutions.hands

hands = mp_hands.Hands(
    static_image_mode=True,
    max_num_hands=1,
    min_detection_confidence=0.5
)


# =========================
# HAND EXTRACTION (IMPROVED)
# =========================
def extract_hand(img):
    img_rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    results = hands.process(img_rgb)

    h, w, _ = img.shape

    if results.multi_hand_landmarks:
        x_list = []
        y_list = []

        for lm in results.multi_hand_landmarks[0].landmark:
            x_list.append(int(lm.x * w))
            y_list.append(int(lm.y * h))

        margin = 80  # 🔥 bigger margin

        x_min = max(0, min(x_list) - margin)
        x_max = min(w, max(x_list) + margin)
        y_min = max(0, min(y_list) - margin)
        y_max = min(h, max(y_list) + margin)

        hand = img[y_min:y_max, x_min:x_max]

        if hand is not None and hand.size > 0:
            return hand

    # 🔥 fallback center crop
    print("⚠️ Using fallback crop")

    return img[h//4:3*h//4, w//4:3*w//4]


# =========================
# PREDICTION FUNCTION
# =========================
def predict_sign(img):
    hand = extract_hand(img)

    if hand is None:
        print("❌ No hand detected")
        return "No Hand", 0.0

    # 🔍 DEBUG IMAGE
    print("Hand shape:", hand.shape)

    # Resize
    hand = cv2.resize(hand, (128, 128))

    # 🔥 SHOW RANGE
    print("Pixel range:", hand.min(), hand.max())

    # Normalize
    hand = hand.astype(np.float32)

    hand = np.expand_dims(hand, axis=0)

    preds = model.predict(hand, verbose=0)

    print("Raw preds:", preds)

    class_id = int(np.argmax(preds))
    confidence = float(np.max(preds))

    return class_names[class_id], confidence