"""
Fix #23 (still has broken text) + regenerate logo with solid background.
"""

import urllib.request
import json
import time
import os
import shutil
from pathlib import Path

COMFYUI_URL = "http://127.0.0.1:8188"
OUTPUT_DIR = Path(r"C:\Users\USER-PC\Desktop\appintoss-project\nostalgia-gacha\public\items")
LOGO_DIR = Path(r"C:\Users\USER-PC\Desktop\appintoss-project\app-logos")
COMFYUI_OUTPUT = Path(r"C:\Users\USER-PC\Downloads\ComfyUI_windows_portable_nvidia\ComfyUI_windows_portable\ComfyUI\output")

WIDTH = 512
HEIGHT = 512


def build_workflow(seed, clip_l, t5xxl, prefix, w=512, h=512):
    return {
        "prompt": {
            "1": {
                "class_type": "UnetLoaderGGUF",
                "inputs": {"unet_name": "flux1-schnell-Q4_K_S.gguf"}
            },
            "2": {
                "class_type": "DualCLIPLoaderGGUF",
                "inputs": {
                    "clip_name1": "clip_l.safetensors",
                    "clip_name2": "t5-v1_1-xxl-encoder-Q4_K_M.gguf",
                    "type": "flux"
                }
            },
            "3": {
                "class_type": "CLIPTextEncodeFlux",
                "inputs": {
                    "clip": ["2", 0],
                    "clip_l": clip_l,
                    "t5xxl": t5xxl,
                    "guidance": 3.5
                }
            },
            "4": {
                "class_type": "CLIPTextEncodeFlux",
                "inputs": {
                    "clip": ["2", 0],
                    "clip_l": "",
                    "t5xxl": "",
                    "guidance": 3.5
                }
            },
            "5": {
                "class_type": "EmptyLatentImage",
                "inputs": {"width": w, "height": h, "batch_size": 1}
            },
            "6": {
                "class_type": "KSampler",
                "inputs": {
                    "model": ["1", 0],
                    "seed": seed,
                    "steps": 4,
                    "cfg": 1.0,
                    "sampler_name": "euler",
                    "scheduler": "simple",
                    "positive": ["3", 0],
                    "negative": ["4", 0],
                    "latent_image": ["5", 0],
                    "denoise": 1.0
                }
            },
            "7": {
                "class_type": "VAELoader",
                "inputs": {"vae_name": "ae.safetensors"}
            },
            "8": {
                "class_type": "VAEDecode",
                "inputs": {"samples": ["6", 0], "vae": ["7", 0]}
            },
            "9": {
                "class_type": "SaveImage",
                "inputs": {"images": ["8", 0], "filename_prefix": prefix}
            }
        }
    }


def queue_prompt(workflow):
    data = json.dumps(workflow).encode('utf-8')
    req = urllib.request.Request(f"{COMFYUI_URL}/prompt", data=data, headers={'Content-Type': 'application/json'})
    resp = urllib.request.urlopen(req)
    return json.loads(resp.read())['prompt_id']


def wait_for_completion(prompt_id, timeout=300):
    start = time.time()
    while time.time() - start < timeout:
        try:
            resp = urllib.request.urlopen(f"{COMFYUI_URL}/history/{prompt_id}")
            history = json.loads(resp.read())
            if prompt_id in history:
                status = history[prompt_id].get('status', {})
                if status.get('completed', False) or status.get('status_str') == 'success':
                    return history[prompt_id]
                if status.get('status_str') == 'error':
                    return None
        except:
            pass
        time.sleep(3)
    return None


def find_output_file(history):
    try:
        for node_out in history.get('outputs', {}).values():
            if 'images' in node_out:
                for img in node_out['images']:
                    return img.get('filename', '')
    except:
        pass
    return ''


def process(seed, clip_l, t5xxl, prefix, dst_path, remove_bg=True, w=512, h=512):
    workflow = build_workflow(seed, clip_l, t5xxl, prefix, w, h)
    prompt_id = queue_prompt(workflow)
    print(f"  Queued: {prompt_id}")

    history = wait_for_completion(prompt_id)
    if not history:
        print("  FAILED")
        return False

    filename = find_output_file(history)
    src_path = COMFYUI_OUTPUT / filename
    if not src_path.exists():
        for subdir in COMFYUI_OUTPUT.iterdir():
            if subdir.is_dir():
                c = subdir / filename
                if c.exists():
                    src_path = c
                    break

    if src_path.exists():
        if remove_bg:
            try:
                from PIL import Image
                from rembg import remove
                img = Image.open(str(src_path))
                img = remove(img)
                img = img.resize((w, h), Image.LANCZOS)
                img.save(str(dst_path), 'PNG', optimize=True)
            except ImportError:
                shutil.copy2(str(src_path), str(dst_path))
        else:
            try:
                from PIL import Image
                img = Image.open(str(src_path))
                img = img.resize((w, h), Image.LANCZOS)
                img.save(str(dst_path), 'PNG', optimize=True)
            except ImportError:
                shutil.copy2(str(src_path), str(dst_path))
        size_kb = os.path.getsize(str(dst_path)) / 1024
        print(f"  Saved: {dst_path.name} ({size_kb:.0f}KB)")
        return True
    print(f"  File not found: {src_path}")
    return False


def main():
    print("=" * 60)
    print("Fix #23 + Logo regeneration")
    print("=" * 60)

    # Fix #23 - manga cafe membership card without ANY text
    print("\n[1] Fixing #23 만화방 회원증 (no text at all)")
    clip_l = "pixel art of a small card with cute manga girl character illustration and book icon, membership card shape, olive green"
    t5xxl = (
        "cute pixel art, 16-bit retro game style, single centered object, "
        "clean plain white background, no text no letters no words no writing no characters, "
        "a small rectangular laminated card with cute anime girl face illustration and small book icon, "
        "comic book rental shop membership card, olive green and cream color scheme, "
        "simple clean design with character portrait and decorative border only"
    )
    process(90223, clip_l, t5xxl, "nostalgia_fix23", OUTPUT_DIR / "23.png", remove_bg=True)

    # Logo - with warm orange background, no bg removal
    print("\n[2] Generating logo with solid background")
    clip_l = "app icon, pixel art red gashapon machine with colorful capsules, warm orange gradient background, rounded corners"
    t5xxl = (
        "mobile app icon design, centered composition, pixel art style, "
        "a cute red gashapon capsule vending machine with colorful round capsules visible through glass window, "
        "warm orange to peach gradient solid background filling entire image, "
        "rounded square composition, clean simple design, no text no letters, "
        "vibrant warm colors, nostalgic retro feel, game item style"
    )
    process(91000, clip_l, t5xxl, "nostalgia_logo2", LOGO_DIR / "nostalgia-gacha.png", remove_bg=False)

    print("\nDONE!")


if __name__ == '__main__':
    main()
