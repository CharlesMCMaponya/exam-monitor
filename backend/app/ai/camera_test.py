import cv2
from ultralytics import YOLO
import time

def run_camera_test():
    print("Loading YOLO11n model...")
    # Load the lightweight YOLO11 nano model
    model = YOLO("yolo11n.pt") 
    
    # Open the default webcam (0)
    print("Starting webcam...")
    cap = cv2.VideoCapture(0)
    
    if not cap.isOpened():
        print("Error: Could not open webcam.")
        return

    print("Camera started! Press 'q' in the video window to quit.")
    
    # To calculate FPS
    prev_time = time.time()
    
    while True:
        # Read a frame from the webcam
        ret, frame = cap.read()
        if not ret:
            print("Failed to grab frame.")
            break
            
        # Run YOLO detection on the frame (classes=[0] means only detect 'person')
        results = model(frame, classes=[0], verbose=False)
        
        # Plot the bounding boxes on the frame
        annotated_frame = results[0].plot()
        
        # Calculate FPS
        curr_time = time.time()
        fps = 1 / (curr_time - prev_time)
        prev_time = curr_time
        
        # Draw FPS on the screen
        cv2.putText(annotated_frame, f"FPS: {fps:.1f}", (10, 30), 
                    cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        
        # Show the video feed
        cv2.imshow("AI Exam Monitor - Camera Test", annotated_frame)
        
        # Press 'q' to quit
        if cv2.waitKey(1) & 0xFF == ord('q'):
            break
            
    # Clean up
    cap.release()
    cv2.destroyAllWindows()
    print("Camera test closed.")

if __name__ == "__main__":
    run_camera_test()