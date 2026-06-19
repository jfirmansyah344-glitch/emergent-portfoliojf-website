"""Remove background from 4 portraits."""
import os, requests
from rembg import remove, new_session
from PIL import Image
from io import BytesIO

OUT = "/app/frontend/public/portraits"
os.makedirs(OUT, exist_ok=True)

PORTRAITS = {
    "black": "https://customer-assets.emergentagent.com/job_2996260e-1851-4d8e-92e0-38053ebd889f/artifacts/joqjbbmc_Black%20shirt_Juan.png",
    "navy":  "https://customer-assets.emergentagent.com/job_2996260e-1851-4d8e-92e0-38053ebd889f/artifacts/v9123kso_kemeja%20navy_juan.png",
    "blue":  "https://customer-assets.emergentagent.com/job_2996260e-1851-4d8e-92e0-38053ebd889f/artifacts/p68ozryf_kemeja%20blue_juan.png",
    "white": "https://customer-assets.emergentagent.com/job_2996260e-1851-4d8e-92e0-38053ebd889f/artifacts/16ngj93f_white%20shirt_juan.png",
}

session = new_session("u2net")

for key, url in PORTRAITS.items():
    out_path = f"{OUT}/{key}.png"
    if os.path.exists(out_path) and os.path.getsize(out_path) > 100000:
        print(f"skip {key}")
        continue
    print(f"Processing {key}...", flush=True)
    r = requests.get(url, timeout=60)
    inp = Image.open(BytesIO(r.content)).convert("RGBA")
    out = remove(inp, session=session, alpha_matting=True,
                 alpha_matting_foreground_threshold=240,
                 alpha_matting_background_threshold=10,
                 alpha_matting_erode_size=4)
    out.save(out_path, "PNG")
    print(f"  saved {out_path}", flush=True)

print("ALL DONE.", flush=True)
