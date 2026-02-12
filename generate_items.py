"""
Generate 30 Nostalgia Gacha ITEM images using ComfyUI Flux Schnell GGUF.
Style: 16-bit pixel art, retro game style, nostalgic Korean childhood items.
Output: nostalgia-gacha/public/items/1.png ~ 30.png (512x512px)
"""

import urllib.request
import json
import time
import os
import shutil
from pathlib import Path

COMFYUI_URL = "http://127.0.0.1:8188"
OUTPUT_DIR = Path(r"C:\Users\USER-PC\Desktop\appintoss-project\nostalgia-gacha\public\items")
COMFYUI_OUTPUT = Path(r"C:\Users\USER-PC\Downloads\ComfyUI_windows_portable_nvidia\ComfyUI_windows_portable\ComfyUI\output")

WIDTH = 512
HEIGHT = 512

# Base style description
BASE = (
    "cute pixel art, 16-bit retro game style, single centered object, "
    "clean plain white background, no background pattern, no shadow, "
    "detailed pixel rendering, warm nostalgic colors, simple and iconic design, "
    "game item sprite, transparent style background"
)

# 30 nostalgia items
ITEM_DATA = {
    1: {
        "name": "향기나는 지우개",
        "seed": 90001,
        "prompt": "cute pixel art of a colorful scented eraser, strawberry shaped pink eraser, kawaii food eraser collection, small cute stationery item, pastel pink colors",
    },
    2: {
        "name": "딱지",
        "seed": 90002,
        "prompt": "cute pixel art of Korean paper pog ddakji, folded colorful paper square card game piece, traditional Korean children toy, red and blue folded paper",
    },
    3: {
        "name": "다마고치",
        "seed": 90003,
        "prompt": "cute pixel art of a Tamagotchi virtual pet device, small egg-shaped electronic toy with tiny screen showing pixel creature, retro 90s toy, green and white",
    },
    4: {
        "name": "삐삐",
        "seed": 90004,
        "prompt": "cute pixel art of a retro pager beeper device, small black rectangular device with green LCD screen showing numbers, 90s communication device, blue tint",
    },
    5: {
        "name": "캐릭터 연필",
        "seed": 90005,
        "prompt": "cute pixel art of a colorful character pencil, wooden pencil with anime character print, cute Japanese style stationery pencil, red and yellow colors",
    },
    6: {
        "name": "요요",
        "seed": 90006,
        "prompt": "cute pixel art of a colorful yo-yo toy, round disc yo-yo with string, classic retro spinning toy, bright orange and red colors",
    },
    7: {
        "name": "구슬",
        "seed": 90007,
        "prompt": "cute pixel art of colorful glass marbles, shiny transparent glass spheres with swirl patterns inside, collection of game marbles, turquoise and green",
    },
    8: {
        "name": "팽이",
        "seed": 90008,
        "prompt": "cute pixel art of a Beyblade spinning top toy, metallic battle spinning top with launcher, retro battle toy, dark red and silver colors",
    },
    9: {
        "name": "포켓몬빵 스티커",
        "seed": 90009,
        "prompt": "cute pixel art of a Pokemon bread sticker, holographic collectible sticker with Pikachu character, shiny golden foil sticker, yellow and gold",
    },
    10: {
        "name": "키티 필통",
        "seed": 90010,
        "prompt": "cute pixel art of a Hello Kitty metal pencil case, rectangular tin pencil box with magnetic closure, pink kawaii stationery case, pink and white",
    },
    11: {
        "name": "로봇 지우개",
        "seed": 90011,
        "prompt": "cute pixel art of a small robot eraser toy, tiny colorful robot figure made of erasers that can be assembled, mechanical toy eraser, gray and blue",
    },
    12: {
        "name": "미니카",
        "seed": 90012,
        "prompt": "cute pixel art of a mini 4WD racing car toy, small colorful race car with big wheels, Let's and Go style toy car, blue and white racing car",
    },
    13: {
        "name": "공기놀이",
        "seed": 90013,
        "prompt": "cute pixel art of Korean jacks game pieces gonggi, five small colorful plastic stones game pieces, traditional Korean children game, orange and multicolor",
    },
    14: {
        "name": "스티커사진",
        "seed": 90014,
        "prompt": "cute pixel art of a photo sticker strip, purikura photo booth pictures with cute decorations and doodles, small photo strip with frames, purple and pink",
    },
    15: {
        "name": "전자펫",
        "seed": 90015,
        "prompt": "cute pixel art of a digital pet keychain device, small round electronic pet toy with LCD screen, 90s virtual pet gadget, green and white colors",
    },
    16: {
        "name": "문방구 뽑기",
        "seed": 90016,
        "prompt": "cute pixel art of a small gashapon capsule machine, retro candy store capsule vending machine with colorful capsules inside, coin slot toy machine, red machine",
    },
    17: {
        "name": "슬라임",
        "seed": 90017,
        "prompt": "cute pixel art of colorful slime toy, glittery stretchy slime blob in container, sparkly gooey toy, cyan and turquoise with glitter",
    },
    18: {
        "name": "방학숙제 일기장",
        "seed": 90018,
        "prompt": "cute pixel art of a Korean school diary notebook, summer vacation homework diary with weather stickers and crayon drawings, green covered notebook, green and white",
    },
    19: {
        "name": "캐릭터 자유학습장",
        "seed": 90019,
        "prompt": "cute pixel art of a Korean character study notebook, school exercise book with cartoon character on cover, student notebook, blue and white with character",
    },
    20: {
        "name": "불량식품",
        "seed": 90020,
        "prompt": "cute pixel art of Korean street snack junk food, small cheap candy and snacks from corner store, colorful wrapped cheap candies and treats, red and yellow packaging",
    },
    21: {
        "name": "PC방 메뉴판",
        "seed": 90021,
        "prompt": "cute pixel art of a Korean PC bang internet cafe menu board, small laminated menu with ramen and cola, retro gaming cafe menu, dark purple with neon text",
    },
    22: {
        "name": "오락실 코인",
        "seed": 90022,
        "prompt": "cute pixel art of an arcade game token coin, golden metal coin with star emblem for arcade machines, shiny game token, gold and bronze colors",
    },
    23: {
        "name": "만화방 회원증",
        "seed": 90023,
        "prompt": "cute pixel art of a Korean manga cafe membership card, small laminated card with cartoon character stamp, comic book rental shop card, olive green card",
    },
    24: {
        "name": "학교 급식표",
        "seed": 90024,
        "prompt": "cute pixel art of a Korean school lunch meal ticket, paper cafeteria meal coupon with stamp marks, school food ticket, beige and pink paper",
    },
    25: {
        "name": "비디오테이프",
        "seed": 90025,
        "prompt": "cute pixel art of a VHS video cassette tape, retro movie rental VHS tape with colorful label, 90s home video tape, dark navy blue with label",
    },
    26: {
        "name": "교환일기장",
        "seed": 90026,
        "prompt": "cute pixel art of a shared diary notebook with small lock, cute friendship exchange diary with heart lock and key, secret diary, pink and rose colors",
    },
    27: {
        "name": "줄넘기",
        "seed": 90027,
        "prompt": "cute pixel art of a colorful jump rope, school exercise skipping rope with wooden handles, PE class jump rope, olive and yellow colors",
    },
    28: {
        "name": "색종이 학",
        "seed": 90028,
        "prompt": "cute pixel art of a colorful origami paper crane, traditional folded paper crane bird, Japanese style origami, bright pink and rainbow paper",
    },
    29: {
        "name": "카세트테이프",
        "seed": 90029,
        "prompt": "cute pixel art of a music cassette tape, retro audio mixtape with handwritten label, 90s music tape, brown and tan colors",
    },
    30: {
        "name": "편지지세트",
        "seed": 90030,
        "prompt": "cute pixel art of a cute letter paper set, kawaii stationery set with decorated envelopes and character paper, scented letter writing set, purple and lavender",
    },
}


def build_workflow(item_id: int) -> dict:
    """Build ComfyUI txt2img workflow for pixel art items."""
    item = ITEM_DATA[item_id]
    t5xxl = f"{BASE}, {item['prompt']}"
    clip_l = f"pixel art, {item['prompt']}"
    prefix = f"nostalgia_{item_id}"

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
                    "seed": item["seed"],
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
        # Remove background → transparent PNG
        img = remove(img)
        img = img.resize((w, h), Image.LANCZOS)
        img.save(dst, 'PNG', optimize=True)
        return True
    except ImportError:
        shutil.copy2(src, dst)
        return False


def main():
    os.makedirs(OUTPUT_DIR, exist_ok=True)

    print("=" * 60)
    print("Generating 30 Nostalgia Gacha ITEMS via ComfyUI Flux")
    print(f"Resolution: {WIDTH}x{HEIGHT} (pixel art)")
    print(f"Output: {OUTPUT_DIR}")
    print("=" * 60)

    try:
        resp = urllib.request.urlopen(f"{COMFYUI_URL}/system_stats")
        stats = json.loads(resp.read())
        gpu = stats.get("devices", [{}])[0].get("name", "unknown")
        print(f"ComfyUI connected: {gpu}")
    except Exception as e:
        print(f"ComfyUI not available: {e}")
        print("Please start ComfyUI first!")
        return

    success_count = 0
    fail_count = 0

    for item_id in range(1, 31):
        item = ITEM_DATA[item_id]
        print(f"\n[{item_id:2d}/30] {item['name']} (seed={item['seed']})")

        workflow = build_workflow(item_id)
        try:
            prompt_id = queue_prompt(workflow)
            print(f"  Queued: {prompt_id}")
        except Exception as e:
            print(f"  FAILED to queue: {e}")
            fail_count += 1
            continue

        history = wait_for_completion(prompt_id, timeout=300)
        if not history:
            fail_count += 1
            continue

        filename = find_output_file(history)
        if not filename:
            print("  No output file found")
            fail_count += 1
            continue

        src_path = COMFYUI_OUTPUT / filename
        dst_path = OUTPUT_DIR / f"{item_id}.png"

        if not src_path.exists():
            for subdir in COMFYUI_OUTPUT.iterdir():
                if subdir.is_dir():
                    candidate = subdir / filename
                    if candidate.exists():
                        src_path = candidate
                        break

        if src_path.exists():
            resized = resize_image(str(src_path), str(dst_path), WIDTH, HEIGHT)
            size_kb = os.path.getsize(str(dst_path)) / 1024
            print(f"  Saved: {dst_path.name} ({size_kb:.0f}KB) {'(bg removed)' if resized else '(copy)'}")
            success_count += 1
        else:
            print(f"  Output file not found: {src_path}")
            fail_count += 1

    print(f"\n{'=' * 60}")
    print(f"DONE: {success_count} succeeded, {fail_count} failed")
    if list(OUTPUT_DIR.glob('*.png')):
        total_size = sum(f.stat().st_size for f in OUTPUT_DIR.glob('*.png')) / 1024
        print(f"Total size: {total_size:.0f}KB")
    print("=" * 60)


if __name__ == '__main__':
    main()
