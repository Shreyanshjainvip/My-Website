import time
import random
import string
import sys

try:
    import pyautogui
except ImportError:
    print("ERROR: pyautogui is not installed! Run: pip install pyautogui")
    sys.exit(1)

TARGET_CODE = """ """

COUNTDOWN_SECONDS = 5
TYPO_CHANCE = 0.04
PAUSE_CHANCE = 0.05
MIN_KEY_DELAY = 0.04
MAX_KEY_DELAY = 0.12

def type_humanlike(text):
    print("--- SCRIPT INITIALIZED ---", flush=True)
    print(f"Starting in {COUNTDOWN_SECONDS} seconds! Click your target editor window NOW!", flush=True)
    
    for i in range(COUNTDOWN_SECONDS, 0, -1):
        print(f"Counting down: {i}...", flush=True)
        time.sleep(1)
    
    print(">>> TYPING STARTED <<<", flush=True)
    pyautogui.FAILSAFE = True

    for char in text:
        time.sleep(random.uniform(MIN_KEY_DELAY, MAX_KEY_DELAY))

        if random.random() < PAUSE_CHANCE and char not in [' ', '\n']:
            time.sleep(random.uniform(0.5, 1.5))

        if char in string.ascii_letters and random.random() < TYPO_CHANCE:
            wrong_char = random.choice(string.ascii_letters)
            pyautogui.write(wrong_char)
            time.sleep(random.uniform(0.1, 0.2))
            pyautogui.press('backspace')
            time.sleep(random.uniform(0.1, 0.2))

        pyautogui.write(char)

    print("\n--- TYPING FINISHED ---", flush=True)

if __name__ == "__main__":
    type_humanlike(TARGET_CODE)