import sys
print(sys.path)
try:
    from moviepy.editor import VideoFileClip, concatenate_videoclips
    print("moviepy.editor import successful!")
except ImportError as e:
    print(f"Error importing moviepy.editor: {e}")
