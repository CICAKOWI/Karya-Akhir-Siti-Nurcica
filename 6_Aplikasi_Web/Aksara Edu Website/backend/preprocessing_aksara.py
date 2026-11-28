import numpy as np
from PIL import Image, ImageOps, ImageFilter

def ambang_otsu(a8):
    hist = np.bincount(a8.ravel(), minlength=256).astype(np.float64)
    p = hist / max(hist.sum(), 1)
    omega = np.cumsum(p)
    mu = np.cumsum(p * np.arange(256))
    mu_t = mu[-1]
    denom = omega * (1.0 - omega)
    sigma = np.where(denom > 1e-12, (mu_t * omega - mu) ** 2 / np.maximum(denom, 1e-12), 0.0)
    return int(np.argmax(sigma))

def normalisasi_citra(sumber, ukuran=224, margin=0.08):
    # sumber: path berkas ATAU objek PIL.Image. Keluaran: PIL.Image RGB ukuran x ukuran
    img = (sumber if isinstance(sumber, Image.Image) else Image.open(sumber)).convert("L")
    a = np.asarray(img, dtype=np.float32)

    tepi = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    if np.median(tepi) < 128:
        a = 255.0 - a

    a8 = np.clip(a, 0, 255).astype(np.uint8)
    a8 = np.asarray(Image.fromarray(a8).filter(ImageFilter.MedianFilter(3)))

    amb = ambang_otsu(a8)
    tinta = a8 < amb
    h, w = tinta.shape
    ys = np.where(tinta.sum(1) >= max(1, int(0.01 * w)))[0]
    xs = np.where(tinta.sum(0) >= max(1, int(0.01 * h)))[0]
    if len(ys) and len(xs):
        y0, y1, x0, x1 = ys[0], ys[-1], xs[0], xs[-1]
        m = int(margin * max(y1 - y0 + 1, x1 - x0 + 1))
        y0 = max(0, y0 - m); x0 = max(0, x0 - m)
        y1 = min(h - 1, y1 + m); x1 = min(w - 1, x1 + m)
        a8 = a8[y0:y1 + 1, x0:x1 + 1]

    hh, ww = a8.shape
    s = max(hh, ww)
    kanvas = np.full((s, s), 255, np.uint8)
    oy, ox = (s - hh) // 2, (s - ww) // 2
    kanvas[oy:oy + hh, ox:ox + ww] = a8

    out = Image.fromarray(kanvas).resize((ukuran, ukuran), Image.LANCZOS)
    out = ImageOps.autocontrast(out, cutoff=1)
    return out.convert("RGB")
