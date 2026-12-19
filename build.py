import hashlib, json, os, shutil, sys
# usage: python3 tools/build.py <folder with the original archive .html files>
SRC = sys.argv[1].rstrip("/") + "/" if len(sys.argv) > 1 else "archive/"
OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + "/"
CM = "Geometry_Dash_Clean_Mods"
GM = "Geode_Web_Popular_Mods_fixed"
B = lambda v, files, notes, t="": dict(v=v, files=files, notes=notes, t=t)

LINES = [
 dict(id="clean-mods", name="Geometry Dash Clean Mods", c=["#1d3b53", "#0f2233", "#66c0f4"],
  tags=["Mod menu", "Death tracker", "FPS overlay", "Proxy tools"],
  desc="The stock webport with a slim in-game mod menu: brightness and GPU options, a read-only death tracker, an FPS overlay and online proxy tools.",
  builds=[
   B("1.0", [CM + ".html"], ["First release of the Clean Mods menu with brightness control and GPU power and anti-aliasing options."]),
   B("1.1", [CM + " (1).html"], ["Added Death Tracker. It only reads the player's X position from game memory and never writes, and switches itself off on any game build it was not made for.", "Added an FPS overlay with frame-time details, a frame-time graph and memory usage."]),
   B("1.2", [CM + " (2).html", CM + " (2) (1).html"], ["Added Online / proxy tools, including a proxy latency check.", "Proxy cooldown shortened from 5 minutes to 60 seconds. Stale cooldowns are cleared on load."]),
   B("1.3", [CM + " (2) (2).html"], ["Replaced the default proxy list.", "Account login data is now only sent through trusted proxies."]),
   B("1.4", [CM + " (2) (3).html"], ["Small adjustment to the default proxy list."]),
   B("1.5", [CM + " (2) (4).html", CM + " (2) (5).html"], ["Custom proxy prompt now shows the saved address.", "Shows a clear message if browser storage is blocked, then reloads after saving."]),
   B("1.6", [CM + " (3).html"], ["Restored the earlier proxy list.", "Added an automatic low-memory mode that is remembered for 3 days.", "Stack traces are limited to 16 frames unless ?debug is in the URL (was 400)."]),
   B("1.7", [CM + " (4).html"], ["FPS overlay restyled: more compact, with fixed-width digits.", "Removed the frame-time, graph and memory rows from settings."]),
   B("1.8", [CM + "_Servers.html"], ["New default server list.", "Account login now uses its own, stricter list of servers."], "Servers"),
  ]),
 dict(id="geode-mods", name="Geometry Dash Geode Web Mods", c=["#2c4a38", "#182a20", "#a4d007"],
  tags=["Mod loader", "40 to 67 mods", "Practice tools", "Overlay HUD"],
  desc="A Geode-style mod loader for the webport. Toggle mods from an in-game window: keybinds, frame tools, practice helpers, a configurable HUD and more.",
  builds=[
   B("1.0", ["Geode_Web_Popular_Mods (1).html"], ["First release of the loader with 40 mods."]),
   B("1.1", [GM + " (6).html"], ["Added Disable Orb Effects (41 mods).", "Memory reads are bounds-checked and fail quietly instead of throwing.", "More keys supported for simulated input."]),
   B("1.2", [GM + ".html"], ["Added competitive and practice tools, including Accurate Percentage, Last Death Marker and Click Gap Meter (47 mods)."]),
   B("1.3", [GM + " (5).html"], ["Added Speedhack with [ and ] hotkeys (53 mods).", "HUD no longer errors when its element is missing."]),
   B("1.4", [GM + " (1).html"], ["Menu grows from 53 to 66 mods."]),
   B("1.5", [GM + " (2).html"], ["Fixed a timer leak in the Pitch mod and a leftover Tab-key listener.", "Fixed the Trail filter modes. The footer now reads QOLMod Web 1.2."]),
   B("1.6", [GM + " (4).html"], ["One more mod (67), and a reworked Disable Orb Effects.", "HUD code guards against missing elements."]),
   B("1.7", [GM + " (3).html"], ["Added custom HUD text with an on/off box on the overlay (66 mods)."], "Custom HUD"),
  ]),
 dict(id="pro", name="Geometry Dash Pro", c=["#54391c", "#2e200f", "#ffc82c"],
  tags=["Pro panel (F2)", "420 FPS", "Jukebox", "Custom server"],
  desc="Clean Mods features plus a Pro panel on F2: your own proxy server, a frame limiter that goes up to 420 FPS, and a Jukebox.",
  builds=[
   B("1.0", ["Geometry_Dash_Pro.html"], ["First Pro build with the Pro panel (F2), death tracker, FPS overlay and online tools."]),
   B("1.1", ["Geometry_Dash_Pro (1).html"], ["Added a Servers (your own proxy) field to the Pro panel. Addresses are tested before they are saved."]),
   B("1.2", ["Geometry_Dash_Pro_420fps.html"], ["Added a frame limiter from 15 to 420 FPS, default 420. Change it in the Pro panel, with ?fps=240 or ?fps=vsync in the URL, or with __gdSetFpsCap(n)."], "420 FPS"),
   B("1.3", ["Geometry_Dash_Pro_420fps_Jukebox_FIXED.html"], ["Added a Jukebox panel in the top-right corner."], "Jukebox"),
  ]),
 dict(id="lite", name="Geometry Dash Lite", c=["#2c4a52", "#162a30", "#7fe0d0"],
  tags=["Frame limiter", "VSync default"],
  desc="A Pro-based build with the frame limiter off by default, so it runs at your screen's refresh rate.",
  builds=[B("1.0", ["Geometry_Dash_Lite.html"], ["Pro feature set with the frame limiter defaulting to VSync instead of 420 FPS.", "Adds preconnect hints so assets start loading sooner."])]),
 dict(id="qol-enhanced", name="Geometry Dash QOL Enhanced", c=["#4a2f3a", "#2a1a22", "#ff7a90"],
  tags=["Mod loader", "29 mods"],
  desc="A smaller Geode-style menu with 29 quality-of-life mods. No death tracker and no frame limiter.",
  builds=[B("1.0", ["Geometry_Dash_QOL_Enhanced.html"], ["Single release. 29 mods and the standard proxy list."])]),
 dict(id="webport", name="Geometry Dash Webport 2.2091", c=["#2b3140", "#171b24", "#c6d4df"],
  tags=["Stock", "Custom songs", "Autosave"],
  desc="The unmodified webport at game version 2.2091: online levels, custom songs and automatic saving.",
  builds=[B("1.0", ["gd 2.209.html"], ["Single release at game version 2.2091.", "Note: this build contains a Google Analytics tag. None of the other builds do."])]),
 dict(id="web-ports", name="Geometry Dash Web-Ports", c=["#3e3a1c", "#221f0d", "#e8d34b"],
  tags=["Different port", "Input tools", "Save backup"],
  desc="Two builds of a different port (web-ports/geometry-dash, pinned to a fixed commit), saved from gn-math.",
  builds=[
   B("1.0", ["Gnmath GD port.html"], ["The plain port as saved from gn-math."], "gn-math"),
   B("1.1", ["Optimal GD.html"], ["Added a competitive tools panel: jump key rebinding and keybind reset, live keystrokes display, fullscreen, save now, and export / import of save backups."], "Optimal"),
  ]),
]

shutil.rmtree(OUT + "builds", ignore_errors=True)
os.makedirs(OUT + "builds")
total_files = 0
for l in LINES:
    for b in l["builds"]:
        p = SRC + b["files"][0]
        data = open(p, "rb").read()
        digests = {hashlib.sha256(open(SRC + f, "rb").read()).hexdigest() for f in b["files"]}
        assert len(digests) == 1, b["files"]  # aliases must be identical
        b["file"] = f'{l["id"]}-{b["v"]}.html'
        b["size"] = len(data)
        b["sha"] = digests.pop()
        b["orig"] = b.pop("files")
        total_files += len(b["orig"])
        shutil.copy(p, OUT + "builds/" + b["file"])
print("source files covered:", total_files, "unique builds:", sum(len(l["builds"]) for l in LINES))
open(OUT + "data.js", "w").write("window.GD=" + json.dumps(LINES, indent=1) + ";\n")
