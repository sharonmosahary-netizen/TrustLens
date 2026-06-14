"""
TrustLens Phone Detection Module

Detects unauthorized mobile phone usage during
online examinations using Haar Cascade classifiers.

Project: TrustLens
Team: Coffee Compilers

Features:
- Detect mobile phones in images
- Draw bounding boxes around detected phones
- Mark phone center points
- Log normalized coordinates
- Save annotated output images
"""

import cv2
import glob
import os

# ======================================================
# Configuration
# ======================================================

CASCADE_PATH = "cascades/phonecascade30.xml"
INPUT_FOLDER = "images/"
OUTPUT_FOLDER = "results/"
RESULT_FILE = "results/res.txt"

# Create output folder if it doesn't exist
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

# Load Haar Cascade
phone_cascade = cv2.CascadeClassifier(CASCADE_PATH)

if phone_cascade.empty():
    raise Exception(
        f"Unable to load cascade file: {CASCADE_PATH}"
    )

print("=" * 60)
print("TrustLens Phone Detection Module Started")
print("=" * 60)

# ======================================================
# Process Images
# ======================================================

image_paths = glob.glob(os.path.join(INPUT_FOLDER, "*.jpg"))

if not image_paths:
    print(f"No images found in '{INPUT_FOLDER}'")

for index, image_path in enumerate(image_paths):

    print(f"\nProcessing: {image_path}")

    img = cv2.imread(image_path)

    if img is None:
        print("Could not read image.")
        continue

    gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)

    phones = phone_cascade.detectMultiScale(
        gray,
        scaleFactor=1.3,
        minNeighbors=10
    )

    print(f"Phones detected: {len(phones)}")

    detected_centers = []

    # Draw detections
    for (x, y, w, h) in phones:

        # Bounding Box
        cv2.rectangle(
            img,
            (x, y),
            (x + w, y + h),
            (255, 0, 0),
            2
        )

        # Center Point
        cx = x + w // 2
        cy = y + h // 2

        cv2.circle(
            img,
            (int(cx), int(cy)),
            4,
            (0, 0, 255),
            -1
        )

        # Normalized Coordinates
        normalized_x = round(cx / img.shape[1], 3)
        normalized_y = round(cy / img.shape[0], 3)

        detected_centers.append(
            (normalized_x, normalized_y)
        )

    # Save coordinate logs
    with open(RESULT_FILE, "a") as file:

        if detected_centers:

            for nx, ny in detected_centers:
                file.write(
                    f"{image_path} {nx} {ny}\n"
                )

        else:
            file.write(
                f"{image_path} NO_PHONE_DETECTED\n"
            )

    # Save annotated image
    output_path = os.path.join(
        OUTPUT_FOLDER,
        f"phone_detected_{index}.jpg"
    )

    cv2.imwrite(output_path, img)

    print(f"Saved: {output_path}")

print("\nPhone Detection Completed Successfully.")
print("=" * 60)

cv2.destroyAllWindows()