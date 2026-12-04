// The comparison videos (StabStitch-D: compare_v2/make_compare.py, our panel cut to the region most frames cover): its 20 test videos
// (StabStitch | StabStitch++ / MViS | GeoStitch) by Table 2's categories,
// and MMCD with three to six cameras (MViS above, GeoStitch below).  Files in static/videos/<kind>/<id>.mp4 (encode_videos.sh).
// MMCD: 13 scenes, every one over its whole video, both panels uncut (the union of the clip's content; compare_v2/make_compare_uncut.py).
window.GEOSTITCH_VIDEOS = [{"name": "Regular", "items": [["stabd", "00000107", ""], ["stabd", "00000101", ""], ["stabd", "MR002", ""], ["stabd", "S13", ""], ["stabd", "S28", ""]]}, {"name": "Low-Light", "items": [["stabd", "00000100", ""], ["stabd", "0000074", ""], ["stabd", "0000085", ""], ["stabd", "0000090", ""], ["stabd", "0000099", ""]]}, {"name": "Low-Texture", "items": [["stabd", "00000140", ""], ["stabd", "0000021", ""], ["stabd", "0000037", ""], ["stabd", "0000040", ""], ["stabd", "ML001", ""]]}, {"name": "Fast-Moving", "items": [["stabd", "00000168", ""], ["stabd", "00000175", ""], ["stabd", "00000224", ""], ["stabd", "MR006", ""], ["stabd", "SF34", ""]]}, {"name": "Multi-camera", "items": [["mmcd", "scene_10", "N = 3"], ["mmcd", "scene_4", "N = 3"], ["mmcd", "scene_21", "N = 3"], ["mmcd", "scene_25", "N = 4"], ["mmcd", "scene_47", "N = 4"], ["mmcd", "scene_51", "N = 5"], ["mmcd", "scene_57", "N = 6"], ["mmcd", "scene_27", "N = 6"], ["mmcd", "scene_50", "N = 6"], ["mmcd", "scene_53", "N = 6"], ["mmcd", "scene_58", "N = 6"], ["mmcd", "scene_59", "N = 6"], ["mmcd", "scene_101", "N = 6"]]}];

// The opening viewer's videos, from the ones above: StabStitch-D videos of the paper's figure, and MMCD scenes where MViS keeps
// only part of the scene.
window.GEOSTITCH_HIGHLIGHTS = {"video2": [["stabd", "0000037"], ["stabd", "00000168"], ["stabd", "S28"]],
  "videoN": [["mmcd", "scene_101"], ["mmcd", "scene_25"], ["mmcd", "scene_4"], ["mmcd", "scene_51"]]};
