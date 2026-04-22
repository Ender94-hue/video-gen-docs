import os


import time

import uuid
import requests
from fastapi import FastAPI, BackgroundTasks, HTTPException
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from moviepy.editor import VideoFileClip, concatenate_videoclips
from typing import List, Dict

app = FastAPI()

# Configuración
HF_TOKEN = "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"
MODEL_ID = "THUDM/CogVideoX-5b"
API_URL = f"https://api-inference.huggingface.co/models/{MODEL_ID}"
HEADERS = {"Authorization": f"Bearer {HF_TOKEN}"}

# Directorios
STATIC_DIR = "static"
TEMP_DIR = "temp_clips"
OUTPUT_DIR = "outputs"

for d in [TEMP_DIR, OUTPUT_DIR]:
    os.makedirs(d, exist_ok=True)

app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")

# Estado de las tareas (en memoria para simplicidad)
tasks_status: Dict[str, Dict] = {}

class VideoRequest(BaseModel):
    prompt: str
    num_clips: int = 3

def generate_clip(prompt: str, clip_index: int, task_id: str):
    """Genera un clip individual usando la API de Hugging Face."""
    # Variación sutil del prompt para dinamismo
    variations = [
        ", cinematic motion, high dynamic range, fluid movement",
        ", slow motion, high dynamic range, fluid movement",
        ", fast motion, high dynamic range, fluid movement",
        ", epic motion, high dynamic range, fluid movement"
    ]
    
    enhanced_prompt = prompt + variations[clip_index % len(variations)]
    
    payload = {
        "inputs": enhanced_prompt,
        "parameters": {
            "guidance_scale": 7.0,
            "num_inference_steps": 50
        }
    }
    
    response = requests.post(API_URL, headers=HEADERS, json=payload)
    
    if response.status_code != 200:
        raise Exception(f"Error en API de HF: {response.text}")
    
    clip_path = os.path.join(TEMP_DIR, f"{task_id}_clip_{clip_index}.mp4")
    with open(clip_path, "wb") as f:
        f.write(response.content)
    
    return clip_path

def process_video_task(task_id: str, prompt: str, num_clips: int):
    """Lógica de fondo para generar clips y unirlos."""
    try:
        clip_paths = []
        for i in range(num_clips):
            tasks_status[task_id]["progress"] = int((i / (num_clips + 1)) * 100)
            tasks_status[task_id]["message"] = f"Generando clip {i+1} de {num_clips}..."
            
            clip_path = generate_clip(prompt, i, task_id)
            clip_paths.append(clip_path)
            
        # Stitching (Unión de clips)
        tasks_status[task_id]["progress"] = 90
        tasks_status[task_id]["message"] = "Uniendo clips finales..."
        
        clips = [VideoFileClip(p) for p in clip_paths]
        final_video = concatenate_videoclips(clips)
        
        output_filename = f"final_{task_id}.mp4"
        output_path = os.path.join(OUTPUT_DIR, output_filename)
        final_video.write_videofile(output_path, codec="libx264")
        
        # Limpieza de clips temporales
        for clip in clips:
            clip.close()
        for p in clip_paths:
            if os.path.exists(p):
                os.remove(p)
                
        tasks_status[task_id]["progress"] = 100
        tasks_status[task_id]["status"] = "completed"
        tasks_status[task_id]["message"] = "¡Video generado con éxito!"
        tasks_status[task_id]["result_url"] = f"/download/{output_filename}"
        
    except Exception as e:
        tasks_status[task_id]["status"] = "failed"
        tasks_status[task_id]["message"] = f"Error: {str(e)}"

@app.post("/generate")
async def generate_video(request: VideoRequest, background_tasks: BackgroundTasks):
    task_id = str(uuid.uuid4())
    tasks_status[task_id] = {
        "status": "processing",
        "progress": 0,
        "message": "Iniciando tarea...",
        "result_url": None
    }
    background_tasks.add_task(process_video_task, task_id, request.prompt, request.num_clips)
    return {"task_id": task_id}

@app.get("/status/{task_id}")
async def get_status(task_id: str):
    if task_id not in tasks_status:
        raise HTTPException(status_code=404, detail="Tarea no encontrada")
    return tasks_status[task_id]

@app.get("/download/{filename}")
async def download_video(filename: str):
    path = os.path.join(OUTPUT_DIR, filename)
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="Archivo no encontrado")
    return FileResponse(path, media_type="video/mp4", filename=filename)

@app.get("/")
async def read_index():
    return FileResponse(os.path.join(STATIC_DIR, "index.html"))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)