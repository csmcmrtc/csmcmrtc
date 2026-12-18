from gtts import gTTS
import pygame
import os

def speak_text(text, filename="output.mp3"):
    try:
        # Remove old file if exists
        if os.path.exists(filename):
            try:
                os.remove(filename)
            except PermissionError:
                print(f"[WARNING] Couldn't delete {filename}. Trying with different name.")
                filename = "output_temp.mp3"

        # Save speech
        tts = gTTS(text=text, lang='en')
        tts.save(filename)

        # Initialize and play using pygame
        pygame.mixer.init()
        pygame.mixer.music.load(filename)
        pygame.mixer.music.play()

        # Wait until done
        while pygame.mixer.music.get_busy():
            pygame.time.Clock().tick(10)

        pygame.mixer.quit()  # Clean up after playback

    except Exception as e:
        print(f"[ERROR] {e}")
