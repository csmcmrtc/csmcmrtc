from ultralytics import YOLO
model = YOLO(r"C:\my projects\major projec\AI-Based-Traffic-Sign-Detection-Improvement-main\Training\best1.pt")
# results = model(source=r"C:\my projects\major projec\AI-Based-Traffic-Sign-Detection-Improvement-main\Training\test\images\011_1_0014.png", show=True, save=True)


# for r in results:
#     print(r.boxes.xyxy)


metrics = model.val(
    data="C:\my projects\major projec\AI-Based-Traffic-Sign-Detection-Improvement-main\Training\data.yaml",
    split="test"
)

accuracy_map50 = metrics.box.map50 * 100


print(f"Accuracy (mAP@0.5): {accuracy_map50:.2f}%")
print(f"Precision: {metrics.box.mp * 100:.2f}%")
print(f"Recall: {metrics.box.mr * 100:.2f}%")
print(f"mAP@0.5: {metrics.box.map50 * 100:.2f}%")
print(f"mAP@0.5:0.95: {metrics.box.map * 100:.2f}%")


















# python -m venv venv
# venv\Scripts\activate


