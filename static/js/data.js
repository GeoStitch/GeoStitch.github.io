// Tables 1 and 2 of the paper, read from its LaTeX source by build_data.py.
window.GEOSTITCH = {
 "images": {
  "datasets": [
   {
    "name": "UDIS-D",
    "zero": false
   },
   {
    "name": "Classic147",
    "zero": true
   },
   {
    "name": "IVSD",
    "zero": true
   }
  ],
  "metrics": [
   "PSNR",
   "SSIM"
  ],
  "rows": [
   {
    "method": "SIFT+RANSAC",
    "group": "Optimization-based",
    "ours": false,
    "cells": [
     [
      "22.48",
      ""
     ],
     [
      "0.730",
      ""
     ],
     [
      "19.20",
      ""
     ],
     [
      "0.627",
      ""
     ],
     [
      "29.24",
      ""
     ],
     [
      "0.875",
      ""
     ]
    ]
   },
   {
    "method": "APAP",
    "group": "Optimization-based",
    "ours": false,
    "cells": [
     [
      "22.39",
      ""
     ],
     [
      "0.726",
      ""
     ],
     [
      "18.92",
      ""
     ],
     [
      "0.628",
      ""
     ],
     [
      "22.90",
      ""
     ],
     [
      "0.681",
      ""
     ]
    ]
   },
   {
    "method": "SPW",
    "group": "Optimization-based",
    "ours": false,
    "cells": [
     [
      "20.52",
      ""
     ],
     [
      "0.634",
      ""
     ],
     [
      "18.75",
      ""
     ],
     [
      "0.610",
      ""
     ],
     [
      "18.87",
      ""
     ],
     [
      "0.575",
      ""
     ]
    ]
   },
   {
    "method": "LPC",
    "group": "Optimization-based",
    "ours": false,
    "cells": [
     [
      "20.82",
      ""
     ],
     [
      "0.640",
      ""
     ],
     [
      "18.11",
      ""
     ],
     [
      "0.573",
      ""
     ],
     [
      "21.00",
      ""
     ],
     [
      "0.641",
      ""
     ]
    ]
   },
   {
    "method": "MViS",
    "group": "Optimization-based",
    "ours": false,
    "cells": [
     [
      "23.28",
      ""
     ],
     [
      "0.737",
      ""
     ],
     [
      "19.47",
      ""
     ],
     [
      "0.610",
      ""
     ],
     [
      "29.21",
      ""
     ],
     [
      "0.864",
      ""
     ]
    ]
   },
   {
    "method": "UDIS++",
    "group": "Learning-based",
    "ours": false,
    "cells": [
     [
      "23.44",
      ""
     ],
     [
      "0.759",
      ""
     ],
     [
      "17.62",
      ""
     ],
     [
      "0.492",
      ""
     ],
     [
      "23.22",
      ""
     ],
     [
      "0.702",
      ""
     ]
    ]
   },
   {
    "method": "D.H.Stitch",
    "group": "Learning-based",
    "ours": false,
    "cells": [
     [
      "23.93",
      ""
     ],
     [
      "0.773",
      ""
     ],
     [
      "19.64",
      ""
     ],
     [
      "0.622",
      ""
     ],
     [
      "26.62",
      ""
     ],
     [
      "0.815",
      ""
     ]
    ]
   },
   {
    "method": "RopStitch",
    "group": "Learning-based",
    "ours": false,
    "cells": [
     [
      "24.70",
      ""
     ],
     [
      "0.800",
      ""
     ],
     [
      "17.60",
      ""
     ],
     [
      "0.550",
      ""
     ],
     [
      "26.66",
      ""
     ],
     [
      "0.817",
      ""
     ]
    ]
   },
   {
    "method": "DSFN",
    "group": "Learning-based",
    "ours": false,
    "cells": [
     [
      "23.44",
      ""
     ],
     [
      "0.757",
      ""
     ],
     [
      "17.42",
      ""
     ],
     [
      "0.484",
      ""
     ],
     [
      "23.89",
      ""
     ],
     [
      "0.723",
      ""
     ]
    ]
   },
   {
    "method": "UniStitch",
    "group": "Learning-based",
    "ours": false,
    "cells": [
     [
      "25.07",
      ""
     ],
     [
      "0.813",
      ""
     ],
     [
      "18.85",
      ""
     ],
     [
      "0.597",
      ""
     ],
     [
      "27.21",
      ""
     ],
     [
      "0.837",
      ""
     ]
    ]
   },
   {
    "method": "PixelStitch",
    "group": "Learning-based",
    "ours": false,
    "cells": [
     [
      "25.90",
      ""
     ],
     [
      "0.873",
      ""
     ],
     [
      "20.02",
      ""
     ],
     [
      "0.778",
      ""
     ],
     [
      "28.44",
      ""
     ],
     [
      "0.912",
      ""
     ]
    ]
   },
   {
    "method": "GeoStitch† (Ours)",
    "group": "Learning-based",
    "ours": true,
    "cells": [
     [
      "29.48",
      "second"
     ],
     [
      "0.940",
      "second"
     ],
     [
      "23.85",
      "second"
     ],
     [
      "0.891",
      "second"
     ],
     [
      "35.58",
      "second"
     ],
     [
      "0.965",
      "second"
     ]
    ]
   },
   {
    "method": "GeoStitch (Ours)",
    "group": "Learning-based",
    "ours": true,
    "cells": [
     [
      "29.63",
      "best"
     ],
     [
      "0.943",
      "best"
     ],
     [
      "24.34",
      "best"
     ],
     [
      "0.906",
      "best"
     ],
     [
      "35.83",
      "best"
     ],
     [
      "0.969",
      "best"
     ]
    ]
   }
  ]
 },
 "video": {
  "categories": [
   "Regular",
   "Low-Light",
   "Low-Texture",
   "Fast-Moving"
  ],
  "metrics": [
   "PSNR",
   "SSIM",
   "Stab."
  ],
  "rows": [
   {
    "method": "LPC",
    "group": "",
    "ours": false,
    "cells": [
     [
      "24.22",
      ""
     ],
     [
      "0.812",
      ""
     ],
     [
      "0.481",
      ""
     ],
     [
      "--",
      ""
     ],
     [
      "--",
      ""
     ],
     [
      "--",
      ""
     ],
     [
      "--",
      ""
     ],
     [
      "--",
      ""
     ],
     [
      "--",
      ""
     ],
     [
      "23.88",
      ""
     ],
     [
      "0.813",
      ""
     ],
     [
      "0.501",
      ""
     ]
    ]
   },
   {
    "method": "UDIS++",
    "group": "",
    "ours": false,
    "cells": [
     [
      "23.19",
      ""
     ],
     [
      "0.785",
      ""
     ],
     [
      "0.741",
      ""
     ],
     [
      "31.09",
      ""
     ],
     [
      "0.936",
      ""
     ],
     [
      "0.518",
      ""
     ],
     [
      "29.98",
      ""
     ],
     [
      "0.906",
      ""
     ],
     [
      "0.544",
      ""
     ],
     [
      "21.56",
      ""
     ],
     [
      "0.756",
      ""
     ],
     [
      "0.776",
      ""
     ]
    ]
   },
   {
    "method": "StabStitch",
    "group": "",
    "ours": false,
    "cells": [
     [
      "24.64",
      ""
     ],
     [
      "0.832",
      ""
     ],
     [
      "0.966",
      "second"
     ],
     [
      "34.51",
      ""
     ],
     [
      "0.958",
      ""
     ],
     [
      "0.948",
      "best"
     ],
     [
      "33.63",
      ""
     ],
     [
      "0.927",
      ""
     ],
     [
      "0.932",
      "best"
     ],
     [
      "23.36",
      ""
     ],
     [
      "0.787",
      ""
     ],
     [
      "0.966",
      "best"
     ]
    ]
   },
   {
    "method": "StabStitch++",
    "group": "",
    "ours": false,
    "cells": [
     [
      "25.55",
      "second"
     ],
     [
      "0.838",
      ""
     ],
     [
      "0.966",
      "second"
     ],
     [
      "35.25",
      ""
     ],
     [
      "0.959",
      "second"
     ],
     [
      "0.915",
      ""
     ],
     [
      "34.31",
      "second"
     ],
     [
      "0.929",
      ""
     ],
     [
      "0.930",
      "second"
     ],
     [
      "25.65",
      "second"
     ],
     [
      "0.829",
      ""
     ],
     [
      "0.952",
      ""
     ]
    ]
   },
   {
    "method": "MViS",
    "group": "",
    "ours": false,
    "cells": [
     [
      "25.48",
      ""
     ],
     [
      "0.846",
      "second"
     ],
     [
      "0.968",
      "best"
     ],
     [
      "36.18",
      "second"
     ],
     [
      "0.959",
      "second"
     ],
     [
      "0.930",
      ""
     ],
     [
      "31.06",
      ""
     ],
     [
      "0.935",
      "second"
     ],
     [
      "0.906",
      ""
     ],
     [
      "25.40",
      ""
     ],
     [
      "0.848",
      "second"
     ],
     [
      "0.961",
      ""
     ]
    ]
   },
   {
    "method": "GeoStitch (Ours)",
    "group": "",
    "ours": true,
    "cells": [
     [
      "30.56",
      "best"
     ],
     [
      "0.956",
      "best"
     ],
     [
      "0.965",
      ""
     ],
     [
      "39.13",
      "best"
     ],
     [
      "0.980",
      "best"
     ],
     [
      "0.933",
      "second"
     ],
     [
      "38.00",
      "best"
     ],
     [
      "0.976",
      "best"
     ],
     [
      "0.885",
      ""
     ],
     [
      "30.03",
      "best"
     ],
     [
      "0.943",
      "best"
     ],
     [
      "0.962",
      "second"
     ]
    ]
   }
  ]
 }
};
