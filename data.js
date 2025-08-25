var APP_DATA = {
  "scenes": [
    {
      "id": "0-reception",
      "name": "RECEPTION",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 1.2070324248729385,
        "pitch": 0.12801344189926311,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.3357624797382499,
          "pitch": 0.07870670020626491,
          "rotation": 0,
          "target": "1-ro-and-recovery"
        },
        {
          "yaw": -1.1178434702429385,
          "pitch": 0.077708442805827,
          "rotation": 0,
          "target": "2-investment"
        },
        {
          "yaw": 1.62673837034564,
          "pitch": 0.07896221397799863,
          "rotation": 0,
          "target": "3-operational-manager"
        },
        {
          "yaw": 2.3002230278979985,
          "pitch": 0.026048421103942232,
          "rotation": 0,
          "target": "5-customer-care"
        },
        {
          "yaw": 1.8782575006469377,
          "pitch": 0.06053374681597745,
          "rotation": 7.0685834705770345,
          "target": "6-corridor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-ro-and-recovery",
      "name": "RO AND RECOVERY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.027322059335958,
          "pitch": 0.7758176306812388,
          "rotation": 0,
          "target": "0-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-investment",
      "name": "INVESTMENT'",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.8006526939758452,
          "pitch": 0.4419906040694954,
          "rotation": 0,
          "target": "0-reception"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-operational-manager",
      "name": "OPERATIONAL MANAGER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.2312019160932604,
          "pitch": 0.3150729324108301,
          "rotation": 0,
          "target": "4-reception-v2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-reception-v2",
      "name": "RECEPTION V2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.373083894340569,
          "pitch": 0.3565009001557087,
          "rotation": 0,
          "target": "0-reception"
        },
        {
          "yaw": 0.027807618761741537,
          "pitch": 0.1274663489749841,
          "rotation": 0,
          "target": "1-ro-and-recovery"
        },
        {
          "yaw": -0.46340603847431083,
          "pitch": 0.07992056551507432,
          "rotation": 0,
          "target": "2-investment"
        },
        {
          "yaw": -2.085068329337787,
          "pitch": 0.14880746768510988,
          "rotation": 0,
          "target": "5-customer-care"
        },
        {
          "yaw": -2.6174581468375493,
          "pitch": 0.4016725029749839,
          "rotation": 0,
          "target": "6-corridor"
        },
        {
          "yaw": 2.021906071492671,
          "pitch": 0.32096123838508817,
          "rotation": 0,
          "target": "3-operational-manager"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-customer-care",
      "name": "CUSTOMER CARE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [],
      "infoHotspots": []
    },
    {
      "id": "6-corridor",
      "name": "CORRIDOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7382898262234683,
          "pitch": 0.07590819196865972,
          "rotation": 0,
          "target": "7-branch-manager"
        },
        {
          "yaw": -0.16762889291904592,
          "pitch": 0.04586648333967425,
          "rotation": 0,
          "target": "8-corridor-v2"
        },
        {
          "yaw": 0.03902440989115519,
          "pitch": 0.07033526611277985,
          "rotation": 0,
          "target": "9-meeting-room"
        },
        {
          "yaw": 3.112485970581263,
          "pitch": 0.2236633594814066,
          "rotation": 0,
          "target": "4-reception-v2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-branch-manager",
      "name": "BRANCH MANAGER",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.092182030899334,
          "pitch": 0.22854802265642782,
          "rotation": 0,
          "target": "8-corridor-v2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-corridor-v2",
      "name": "CORRIDOR V2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.48065313894545625,
          "pitch": -0.03337226660030268,
          "rotation": 0,
          "target": "6-corridor"
        },
        {
          "yaw": -0.3081036466946596,
          "pitch": 0.17408921049302606,
          "rotation": 0,
          "target": "7-branch-manager"
        },
        {
          "yaw": -1.7531452633609756,
          "pitch": 0.21151437003397255,
          "rotation": 0,
          "target": "9-meeting-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-meeting-room",
      "name": "MEETING ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.2352468121591738,
          "pitch": 0.0853422945995046,
          "rotation": 0,
          "target": "8-corridor-v2"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "DBI PROJECT",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
