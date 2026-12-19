window.GD=[
 {
  "id": "clean-mods",
  "name": "Geometry Dash Clean Mods",
  "c": [
   "#1d3b53",
   "#0f2233",
   "#66c0f4"
  ],
  "tags": [
   "Mod menu",
   "Death tracker",
   "FPS overlay",
   "Proxy tools"
  ],
  "desc": "The stock webport with a slim in-game mod menu: brightness and GPU options, a read-only death tracker, an FPS overlay and online proxy tools.",
  "builds": [
   {
    "v": "1.0",
    "notes": [
     "First release of the Clean Mods menu with brightness control and GPU power and anti-aliasing options."
    ],
    "t": "",
    "file": "clean-mods-1.0.html",
    "size": 120975,
    "sha": "5a85c81c7037a9197d5e9bd19e0a495d117d93a630cfbc13196c263fa6ae8fd4",
    "orig": [
     "Geometry_Dash_Clean_Mods.html"
    ]
   },
   {
    "v": "1.1",
    "notes": [
     "Added Death Tracker. It only reads the player's X position from game memory and never writes, and switches itself off on any game build it was not made for.",
     "Added an FPS overlay with frame-time details, a frame-time graph and memory usage."
    ],
    "t": "",
    "file": "clean-mods-1.1.html",
    "size": 129537,
    "sha": "ac95bca2d0e68afd246414817aa107e316eb6acf754be9bc2c41d1e024592b3f",
    "orig": [
     "Geometry_Dash_Clean_Mods (1).html"
    ]
   },
   {
    "v": "1.2",
    "notes": [
     "Added Online / proxy tools, including a proxy latency check.",
     "Proxy cooldown shortened from 5 minutes to 60 seconds. Stale cooldowns are cleared on load."
    ],
    "t": "",
    "file": "clean-mods-1.2.html",
    "size": 132415,
    "sha": "e37a5e9c7c60592229c992ceb3303dd5f37b35f7530d16a6e0819d9134356c30",
    "orig": [
     "Geometry_Dash_Clean_Mods (2).html",
     "Geometry_Dash_Clean_Mods (2) (1).html"
    ]
   },
   {
    "v": "1.3",
    "notes": [
     "Replaced the default proxy list.",
     "Account login data is now only sent through trusted proxies."
    ],
    "t": "",
    "file": "clean-mods-1.3.html",
    "size": 132764,
    "sha": "3853cbea79b863cefcb570db370346728df22e89040c63e5fb8568c568643953",
    "orig": [
     "Geometry_Dash_Clean_Mods (2) (2).html"
    ]
   },
   {
    "v": "1.4",
    "notes": [
     "Small adjustment to the default proxy list."
    ],
    "t": "",
    "file": "clean-mods-1.4.html",
    "size": 132728,
    "sha": "a1b76b2716c260d8b4e56c9a4e21db70c37d74827ab5177a0990ea6c3dd0825c",
    "orig": [
     "Geometry_Dash_Clean_Mods (2) (3).html"
    ]
   },
   {
    "v": "1.5",
    "notes": [
     "Custom proxy prompt now shows the saved address.",
     "Shows a clear message if browser storage is blocked, then reloads after saving."
    ],
    "t": "",
    "file": "clean-mods-1.5.html",
    "size": 133001,
    "sha": "fcbee92f9867e9aab3b2ae1804a3fdda7c2ccbd604628533363376d1e9483ba5",
    "orig": [
     "Geometry_Dash_Clean_Mods (2) (4).html",
     "Geometry_Dash_Clean_Mods (2) (5).html"
    ]
   },
   {
    "v": "1.6",
    "notes": [
     "Restored the earlier proxy list.",
     "Added an automatic low-memory mode that is remembered for 3 days.",
     "Stack traces are limited to 16 frames unless ?debug is in the URL (was 400)."
    ],
    "t": "",
    "file": "clean-mods-1.6.html",
    "size": 134337,
    "sha": "c2e3238dc9c790d881ea12cc79b61373cbe11f573da18668a977cadbcb060bfc",
    "orig": [
     "Geometry_Dash_Clean_Mods (3).html"
    ]
   },
   {
    "v": "1.7",
    "notes": [
     "FPS overlay restyled: more compact, with fixed-width digits.",
     "Removed the frame-time, graph and memory rows from settings."
    ],
    "t": "",
    "file": "clean-mods-1.7.html",
    "size": 134051,
    "sha": "41649e057924268f6e48a4e5d8393eb4ec6e869206ec691352087568e4137526",
    "orig": [
     "Geometry_Dash_Clean_Mods (4).html"
    ]
   },
   {
    "v": "1.8",
    "notes": [
     "New default server list.",
     "Account login now uses its own, stricter list of servers."
    ],
    "t": "Servers",
    "file": "clean-mods-1.8.html",
    "size": 134825,
    "sha": "2649db83e4c47b392b12af2912209933aeebe9891d90d4c36cfc0805ffaaac43",
    "orig": [
     "Geometry_Dash_Clean_Mods_Servers.html"
    ]
   }
  ]
 },
 {
  "id": "geode-mods",
  "name": "Geometry Dash Geode Web Mods",
  "c": [
   "#2c4a38",
   "#182a20",
   "#a4d007"
  ],
  "tags": [
   "Mod loader",
   "40 to 67 mods",
   "Practice tools",
   "Overlay HUD"
  ],
  "desc": "A Geode-style mod loader for the webport. Toggle mods from an in-game window: keybinds, frame tools, practice helpers, a configurable HUD and more.",
  "builds": [
   {
    "v": "1.0",
    "notes": [
     "First release of the loader with 40 mods."
    ],
    "t": "",
    "file": "geode-mods-1.0.html",
    "size": 194598,
    "sha": "6589da97fd00504583b7c9e779a5f7d67ea8aecdbdd85baed53993f4cc27cc3e",
    "orig": [
     "Geode_Web_Popular_Mods (1).html"
    ]
   },
   {
    "v": "1.1",
    "notes": [
     "Added Disable Orb Effects (41 mods).",
     "Memory reads are bounds-checked and fail quietly instead of throwing.",
     "More keys supported for simulated input."
    ],
    "t": "",
    "file": "geode-mods-1.1.html",
    "size": 195500,
    "sha": "7302a3a61b3491d50f36ce0fd8ede8e1acaefeab36f75c5137f6ceb96346e309",
    "orig": [
     "Geode_Web_Popular_Mods_fixed (6).html"
    ]
   },
   {
    "v": "1.2",
    "notes": [
     "Added competitive and practice tools, including Accurate Percentage, Last Death Marker and Click Gap Meter (47 mods)."
    ],
    "t": "",
    "file": "geode-mods-1.2.html",
    "size": 200673,
    "sha": "0aec9c231eb25ecf16adfab41192cd3eb07a7ead28a60ca75b1ad8234b56282e",
    "orig": [
     "Geode_Web_Popular_Mods_fixed.html"
    ]
   },
   {
    "v": "1.3",
    "notes": [
     "Added Speedhack with [ and ] hotkeys (53 mods).",
     "HUD no longer errors when its element is missing."
    ],
    "t": "",
    "file": "geode-mods-1.3.html",
    "size": 206561,
    "sha": "d2ef5fd8cacb0ef2ee38d7dbf64db3b22af447971ab6ad149b02287c2b9518c2",
    "orig": [
     "Geode_Web_Popular_Mods_fixed (5).html"
    ]
   },
   {
    "v": "1.4",
    "notes": [
     "Menu grows from 53 to 66 mods."
    ],
    "t": "",
    "file": "geode-mods-1.4.html",
    "size": 215837,
    "sha": "036aab2be556d9715c6b375bcbfad2d1e121e07bd574d85edb38ff7811007916",
    "orig": [
     "Geode_Web_Popular_Mods_fixed (1).html"
    ]
   },
   {
    "v": "1.5",
    "notes": [
     "Fixed a timer leak in the Pitch mod and a leftover Tab-key listener.",
     "Fixed the Trail filter modes. The footer now reads QOLMod Web 1.2."
    ],
    "t": "",
    "file": "geode-mods-1.5.html",
    "size": 215928,
    "sha": "77f6bdd318a1c90653928c5b6b44f2df6d59c8c91493e1922bce1b9f4c8bf848",
    "orig": [
     "Geode_Web_Popular_Mods_fixed (2).html"
    ]
   },
   {
    "v": "1.6",
    "notes": [
     "One more mod (67), and a reworked Disable Orb Effects.",
     "HUD code guards against missing elements."
    ],
    "t": "",
    "file": "geode-mods-1.6.html",
    "size": 217472,
    "sha": "c085d7dbad5275c601c15cc9d088a8bdbd4354064956a181f1844b3faf0e22b0",
    "orig": [
     "Geode_Web_Popular_Mods_fixed (4).html"
    ]
   },
   {
    "v": "1.7",
    "notes": [
     "Added custom HUD text with an on/off box on the overlay (66 mods)."
    ],
    "t": "Custom HUD",
    "file": "geode-mods-1.7.html",
    "size": 218558,
    "sha": "031b4249bcb882a1311f5d5f4ac67981c718cab98f484c94173f326fb890e3e4",
    "orig": [
     "Geode_Web_Popular_Mods_fixed (3).html"
    ]
   }
  ]
 },
 {
  "id": "pro",
  "name": "Geometry Dash Pro",
  "c": [
   "#54391c",
   "#2e200f",
   "#ffc82c"
  ],
  "tags": [
   "Pro panel (F2)",
   "420 FPS",
   "Jukebox",
   "Custom server"
  ],
  "desc": "Clean Mods features plus a Pro panel on F2: your own proxy server, a frame limiter that goes up to 420 FPS, and a Jukebox.",
  "builds": [
   {
    "v": "1.0",
    "notes": [
     "First Pro build with the Pro panel (F2), death tracker, FPS overlay and online tools."
    ],
    "t": "",
    "file": "pro-1.0.html",
    "size": 145425,
    "sha": "266492d6c949dc6db6105b9d3c20c98b5f83460b3a91f080816d98eb51604b9c",
    "orig": [
     "Geometry_Dash_Pro.html"
    ]
   },
   {
    "v": "1.1",
    "notes": [
     "Added a Servers (your own proxy) field to the Pro panel. Addresses are tested before they are saved."
    ],
    "t": "",
    "file": "pro-1.1.html",
    "size": 147063,
    "sha": "4d6825fc0da9dd6f9fed8eb028b440ec89d7a5e93962dfc4574c40b6d7bfd295",
    "orig": [
     "Geometry_Dash_Pro (1).html"
    ]
   },
   {
    "v": "1.2",
    "notes": [
     "Added a frame limiter from 15 to 420 FPS, default 420. Change it in the Pro panel, with ?fps=240 or ?fps=vsync in the URL, or with __gdSetFpsCap(n)."
    ],
    "t": "420 FPS",
    "file": "pro-1.2.html",
    "size": 152123,
    "sha": "ae9f246e2d21c6112bcda9352d2a86ec0e1d44c5372440d0f41d99f4005e39da",
    "orig": [
     "Geometry_Dash_Pro_420fps.html"
    ]
   },
   {
    "v": "1.3",
    "notes": [
     "Added a Jukebox panel in the top-right corner."
    ],
    "t": "Jukebox",
    "file": "pro-1.3.html",
    "size": 161718,
    "sha": "3485fecefeb63a59f8a031f16a220fdbc287a468ddc3bfe7b38be274c4cc0c0e",
    "orig": [
     "Geometry_Dash_Pro_420fps_Jukebox_FIXED.html"
    ]
   }
  ]
 },
 {
  "id": "lite",
  "name": "Geometry Dash Lite",
  "c": [
   "#2c4a52",
   "#162a30",
   "#7fe0d0"
  ],
  "tags": [
   "Frame limiter",
   "VSync default"
  ],
  "desc": "A Pro-based build with the frame limiter off by default, so it runs at your screen's refresh rate.",
  "builds": [
   {
    "v": "1.0",
    "notes": [
     "Pro feature set with the frame limiter defaulting to VSync instead of 420 FPS.",
     "Adds preconnect hints so assets start loading sooner."
    ],
    "t": "",
    "file": "lite-1.0.html",
    "size": 152558,
    "sha": "257dab9cacd899467d03be29fe10c078afec4cf15f2f5d409b7caf9d163ab999",
    "orig": [
     "Geometry_Dash_Lite.html"
    ]
   }
  ]
 },
 {
  "id": "qol-enhanced",
  "name": "Geometry Dash QOL Enhanced",
  "c": [
   "#4a2f3a",
   "#2a1a22",
   "#ff7a90"
  ],
  "tags": [
   "Mod loader",
   "29 mods"
  ],
  "desc": "A smaller Geode-style menu with 29 quality-of-life mods. No death tracker and no frame limiter.",
  "builds": [
   {
    "v": "1.0",
    "notes": [
     "Single release. 29 mods and the standard proxy list."
    ],
    "t": "",
    "file": "qol-enhanced-1.0.html",
    "size": 152896,
    "sha": "3fcb2270303e5a1a9cb205f9fea08f02b7a00a0976818c63ff5053d4e150494a",
    "orig": [
     "Geometry_Dash_QOL_Enhanced.html"
    ]
   }
  ]
 },
 {
  "id": "webport",
  "name": "Geometry Dash Webport 2.2091",
  "c": [
   "#2b3140",
   "#171b24",
   "#c6d4df"
  ],
  "tags": [
   "Stock",
   "Custom songs",
   "Autosave"
  ],
  "desc": "The unmodified webport at game version 2.2091: online levels, custom songs and automatic saving.",
  "builds": [
   {
    "v": "1.0",
    "notes": [
     "Single release at game version 2.2091.",
     "Note: this build contains a Google Analytics tag. None of the other builds do."
    ],
    "t": "",
    "file": "webport-1.0.html",
    "size": 174770,
    "sha": "b1a0b87a76058733d1cc3abd7981a451d734de2e5b7aaca2ff78adc0c735d514",
    "orig": [
     "gd 2.209.html"
    ]
   }
  ]
 },
 {
  "id": "web-ports",
  "name": "Geometry Dash Web-Ports",
  "c": [
   "#3e3a1c",
   "#221f0d",
   "#e8d34b"
  ],
  "tags": [
   "Different port",
   "Input tools",
   "Save backup"
  ],
  "desc": "Two builds of a different port (web-ports/geometry-dash, pinned to a fixed commit), saved from gn-math.",
  "builds": [
   {
    "v": "1.0",
    "notes": [
     "The plain port as saved from gn-math."
    ],
    "t": "gn-math",
    "file": "web-ports-1.0.html",
    "size": 1484774,
    "sha": "80b4e518973d0c5d9c1339885efa9aadbfec1e1a3a3a860106623b9892545a71",
    "orig": [
     "Gnmath GD port.html"
    ]
   },
   {
    "v": "1.1",
    "notes": [
     "Added a competitive tools panel: jump key rebinding and keybind reset, live keystrokes display, fullscreen, save now, and export / import of save backups."
    ],
    "t": "Optimal",
    "file": "web-ports-1.1.html",
    "size": 1505531,
    "sha": "0a085d3309dfb806adfd39b699b8a18752ce03a43ca5a7d679d6198664b6e31b",
    "orig": [
     "Optimal GD.html"
    ]
   }
  ]
 }
];
