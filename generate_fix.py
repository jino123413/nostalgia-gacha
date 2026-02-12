"""
Re-generate items with broken Korean text (remove text elements).
Also generate app logo icon.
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

BASE = (
    "cute pixel art, 16-bit retro game style, single centered object, "
    "clean plain white background, no background pattern, no shadow, "
    "detailed pixel rendering, warm nostalgic colors, simple and iconic design, "
    "game item sprite, transparent style background, no text, no letters, no words, no writing"
)

# Items that need re-generation (broken Korean text)
FIX_ITEMS = {
    18: {
        "name": "방학숙제 일기장",
        "seed": 90118,
        "prompt": "cute pixel art of a green school diary notebook with sun and cloud stickers on cover, summer vacation homework diary, colorful stickers and doodles on green book cover, no text no writing no letters",
    },
    19: {
        "name": "캐릭터 자유학습장",
        "seed": 90119,
        "prompt": "cute pixel art of a light blue school notebook with cute cartoon boy character on cover, student exercise book, pastel blue and pink notebook, no text no writing no letters",
    },
    23: {
        "name": "만화방 회원증",
        "seed": 90123,
        "prompt": "cute pixel art of a small laminated membership card with cartoon manga character stamp, comic book rental shop card, olive green and cream colored card with character illustration, no text no writing no letters",
    },
    24: {
        "name": "학교 급식표",
        "seed": 90124,
        "prompt": "cute pixel art of a perforated meal ticket coupon with food icons like rice bowl and soup, school cafeteria meal ticket stub, beige and pink paper ticket with food illustrations, no text no writing no letters",
    },
}

# App logo
LOGO_DATA = {
    "name": "nostalgia-gacha-logo",
    "seed": 90999,
    "prompt": (
        "app icon design, cute pixel art style, a red gashapon capsule vending machine "
        "with colorful capsules visible through glass dome, warm orange background gradient, "
        "rounded square app icon shape, clean simple design, "
        "retro nostalgic feel, no text no letters no words, "
        "vibrant warm colors, centered composition"
    ),
}


def build_workflow(item_id: int, data: dict, prefix: str) -> dict:
    """Build ComfyUI txt2img workflow."""
    t5xxl = f"{BASE}, {data['prompt']}"
    clip_l = f"pixel art, no text, {data['prompt']}"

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
                "inputs": {
                    "width": WIDTH,
                    "height": HEIGHT,
                    "batch_size": 1
                }
            },
            "6": {
                "class_type": "KSampler",
                "inputs": {
                    "model": ["1", 0],
                    "seed": data["seed"],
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


def queue_prompt(workflow: dict) -> str:
    data = json.dumps(workflow).encode('utf-8')
    req = urllib.request.Request(
        f"{COMFYUI_URL}/prompt",
        data=data,
        headers={'Content-Type': 'application/json'}
    )
    resp = urllib.request.urlopen(req)
    return json.loads(resp.read())['prompt_id']


def wait_for_completion(prompt_id: str, timeout: int = 600) -> dict:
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
                    print(f"  ERROR: {json.dumps(status, indent=2)[:500]}")
                    return None
        except Exception:
            pass
        time.sleep(3)
    print(f"  TIMEOUT after {timeout}s")
    return None


def find_output_file(history: dict) -> str:
    try:
        outputs = history.get('outputs', {})
        for node_id, node_out in outputs.items():
            if 'images' in node_out:
                for img in node_out['images']:
                    return img.get('filename', '')
    except Exception as e:
        print(f"  Error parsing output: {e}")
    return ''


def resize_image(src: str, dst: str, w: int, h: int):
    try:
        from PIL import Image
        from rembg import remove
        img = Image.open(src)
        img = remove(img)
        img = img.resize((w, h), Image.LANCZOS)
        img.save(dst, 'PNG', optimize=True)
        return True
    except ImportError:
        shutil.copy2(src, dst)
        return False


def process_item(item_id, data, output_path, prefix, size=(512, 512)):
    print(f"\n  Generating: {data['name']} (seed={data['seed']})")
    workflow = build_workflow(item_id, data, prefix)
    try:
        prompt_id = queue_prompt(workflow)
        print(f"  Queued: {prompt_id}")
    except Exception as e:
        print(f"  FAILED to queue: {e}")
        return False

    history = wait_for_completion(prompt_id, timeout=300)
    if not history:
        return False

    filename = find_output_file(history)
    if not filename:
        print("  No output file found")
        return False

    src_path = COMFYUI_OUTPUT / filename
    if not src_path.exists():
        for subdir in COMFYUI_OUTPUT.iterdir():
            if subdir.is_dir():
                candidate = subdir / filename
                if candidate.exists():
                    src_path = candidate
                    break

    if src_path.exists():
        resized = resize_image(str(src_path), str(output_path), size[0], size[1])
        size_kb = os.path.getsize(str(output_path)) / 1024
        print(f"  Saved: {output_path.name} ({size_kb:.0f}KB) {'(bg removed)' if resized else '(copy)'}")
        return True
    else:
        print(f"  Output file not found: {src_path}")
        return False


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)
    os.makedirs(LOGO_DIR, exist_ok=True)

    print("=" * 60)
    print("Fix broken Korean text items + Generate logo")
    print("=" * 60)

    try:
        resp = urllib.request.urlopen(f"{COMFYUI_URL}/system_stats")
        stats = json.loads(resp.read())
        gpu = stats.get("devices", [{}])[0].get("name", "unknown")
        print(f"ComfyUI connected: {gpu}")
    except Exception as e:
        print(f"ComfyUI not available: {e}")
        return

    # Fix broken text items
    print("\n--- Fixing items with broken Korean text ---")
    for item_id, data in FIX_ITEMS.items():
        dst_path = OUTPUT_DIR / f"{item_id}.png"
        prefix = f"nostalgia_fix_{item_id}"
        process_item(item_id, data, dst_path, prefix)

    # Generate logo
    print("\n--- Generating app logo ---")
    logo_path = LOGO_DIR / "nostalgia-gacha.png"
    process_item(0, LOGO_DATA, logo_path, "nostalgia_logo", size=(512, 512))

    print(f"\n{'=' * 60}")
    print("DONE!")
    print("=" * 60)


if __name__ == '__main__':
    main()
