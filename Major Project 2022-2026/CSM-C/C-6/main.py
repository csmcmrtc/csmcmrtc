from ultralytics import YOLO
model = YOLO('yolov8n.pt')
results = model.train(
    data = 'C:\my projects\major projec\AI-Based-Traffic-Sign-Detection-Improvement-main\Training\data.yaml',
    imgsz = 640,
    epochs = 500,
    batch = 10,
    name = 'yolov8n_custom',
    augment=True
)



