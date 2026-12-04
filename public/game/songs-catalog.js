(function(root) {
  'use strict';
  const SONGS = [
  {
    "id": "funny-pigs",
    "title": "Funny Pigs",
    "audio": "funny-pigs.mp3",
    "durationMs": 30041,
    "bpm": 89,
    "charts": {
      "easy": {
        "chartId": "funny-pigs-easy-v1",
        "audio": "funny-pigs.mp3",
        "durationMs": 30041,
        "difficulty": "easy",
        "judgementWindowMs": 220,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 852,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 2142,
            "type": "ground"
          },
          {
            "id": "003",
            "hitTimeMs": 4244,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 5944,
            "type": "overhead"
          },
          {
            "id": "005",
            "hitTimeMs": 8391,
            "type": "ground"
          },
          {
            "id": "006",
            "hitTimeMs": 10737,
            "type": "ground"
          },
          {
            "id": "007",
            "hitTimeMs": 12631,
            "type": "ground"
          },
          {
            "id": "008",
            "hitTimeMs": 14961,
            "type": "overhead"
          },
          {
            "id": "009",
            "hitTimeMs": 18225,
            "type": "ground"
          },
          {
            "id": "010",
            "hitTimeMs": 20564,
            "type": "overhead"
          },
          {
            "id": "011",
            "hitTimeMs": 24126,
            "type": "ground"
          },
          {
            "id": "012",
            "hitTimeMs": 26748,
            "type": "overhead"
          }
        ]
      },
      "normal": {
        "chartId": "funny-pigs-normal-v1",
        "audio": "funny-pigs.mp3",
        "durationMs": 30041,
        "difficulty": "normal",
        "judgementWindowMs": 150,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 852,
            "type": "overhead"
          },
          {
            "id": "002",
            "hitTimeMs": 2142,
            "type": "ground"
          },
          {
            "id": "003",
            "hitTimeMs": 3278,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 5944,
            "type": "ground"
          },
          {
            "id": "005",
            "hitTimeMs": 7674,
            "type": "overhead"
          },
          {
            "id": "006",
            "hitTimeMs": 9550,
            "type": "overhead"
          },
          {
            "id": "007",
            "hitTimeMs": 10737,
            "type": "ground"
          },
          {
            "id": "008",
            "hitTimeMs": 12631,
            "type": "overhead"
          },
          {
            "id": "009",
            "hitTimeMs": 13942,
            "type": "overhead"
          },
          {
            "id": "010",
            "hitTimeMs": 15953,
            "type": "overhead"
          },
          {
            "id": "011",
            "hitTimeMs": 18225,
            "type": "ground"
          },
          {
            "id": "012",
            "hitTimeMs": 19209,
            "type": "overhead"
          },
          {
            "id": "013",
            "hitTimeMs": 20564,
            "type": "ground"
          },
          {
            "id": "014",
            "hitTimeMs": 21897,
            "type": "ground"
          },
          {
            "id": "015",
            "hitTimeMs": 23601,
            "type": "overhead"
          },
          {
            "id": "016",
            "hitTimeMs": 25830,
            "type": "overhead"
          },
          {
            "id": "017",
            "hitTimeMs": 27207,
            "type": "ground"
          }
        ]
      },
      "hard": {
        "chartId": "funny-pigs-hard-v1",
        "audio": "funny-pigs.mp3",
        "durationMs": 30041,
        "difficulty": "hard",
        "judgementWindowMs": 100,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 852,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 2142,
            "type": "overhead"
          },
          {
            "id": "003",
            "hitTimeMs": 3278,
            "type": "ground"
          },
          {
            "id": "004",
            "hitTimeMs": 4809,
            "type": "overhead"
          },
          {
            "id": "005",
            "hitTimeMs": 5944,
            "type": "overhead"
          },
          {
            "id": "006",
            "hitTimeMs": 7262,
            "type": "ground"
          },
          {
            "id": "007",
            "hitTimeMs": 8595,
            "type": "ground"
          },
          {
            "id": "008",
            "hitTimeMs": 9550,
            "type": "ground"
          },
          {
            "id": "009",
            "hitTimeMs": 10737,
            "type": "overhead"
          },
          {
            "id": "010",
            "hitTimeMs": 12631,
            "type": "ground"
          },
          {
            "id": "011",
            "hitTimeMs": 13942,
            "type": "ground"
          },
          {
            "id": "012",
            "hitTimeMs": 14961,
            "type": "overhead"
          },
          {
            "id": "013",
            "hitTimeMs": 15953,
            "type": "ground"
          },
          {
            "id": "014",
            "hitTimeMs": 17351,
            "type": "overhead"
          },
          {
            "id": "015",
            "hitTimeMs": 18225,
            "type": "ground"
          },
          {
            "id": "016",
            "hitTimeMs": 19209,
            "type": "ground"
          },
          {
            "id": "017",
            "hitTimeMs": 20564,
            "type": "overhead"
          },
          {
            "id": "018",
            "hitTimeMs": 21897,
            "type": "overhead"
          },
          {
            "id": "019",
            "hitTimeMs": 23601,
            "type": "ground"
          },
          {
            "id": "020",
            "hitTimeMs": 24494,
            "type": "overhead"
          },
          {
            "id": "021",
            "hitTimeMs": 25830,
            "type": "ground"
          },
          {
            "id": "022",
            "hitTimeMs": 26748,
            "type": "overhead"
          },
          {
            "id": "023",
            "hitTimeMs": 27207,
            "type": "overhead"
          }
        ]
      }
    }
  },
  {
    "id": "roar",
    "title": "咆哮",
    "audio": "roar.mp3",
    "durationMs": 70191,
    "bpm": 89,
    "charts": {
      "easy": {
        "chartId": "roar-easy-v1",
        "audio": "roar.mp3",
        "durationMs": 70191,
        "difficulty": "easy",
        "judgementWindowMs": 220,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 2697,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 4719,
            "type": "overhead"
          },
          {
            "id": "003",
            "hitTimeMs": 7416,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 10112,
            "type": "ground"
          },
          {
            "id": "005",
            "hitTimeMs": 12135,
            "type": "ground"
          },
          {
            "id": "006",
            "hitTimeMs": 14157,
            "type": "overhead"
          },
          {
            "id": "007",
            "hitTimeMs": 16854,
            "type": "ground"
          },
          {
            "id": "008",
            "hitTimeMs": 19551,
            "type": "overhead"
          },
          {
            "id": "009",
            "hitTimeMs": 22247,
            "type": "overhead"
          },
          {
            "id": "010",
            "hitTimeMs": 25618,
            "type": "ground"
          },
          {
            "id": "011",
            "hitTimeMs": 28315,
            "type": "ground"
          },
          {
            "id": "012",
            "hitTimeMs": 31011,
            "type": "overhead"
          },
          {
            "id": "013",
            "hitTimeMs": 33708,
            "type": "ground"
          },
          {
            "id": "014",
            "hitTimeMs": 36404,
            "type": "overhead"
          },
          {
            "id": "015",
            "hitTimeMs": 38791,
            "type": "ground"
          },
          {
            "id": "016",
            "hitTimeMs": 41500,
            "type": "ground"
          },
          {
            "id": "017",
            "hitTimeMs": 45843,
            "type": "ground"
          },
          {
            "id": "018",
            "hitTimeMs": 48539,
            "type": "overhead"
          },
          {
            "id": "019",
            "hitTimeMs": 51910,
            "type": "ground"
          },
          {
            "id": "020",
            "hitTimeMs": 54607,
            "type": "overhead"
          },
          {
            "id": "021",
            "hitTimeMs": 56629,
            "type": "overhead"
          },
          {
            "id": "022",
            "hitTimeMs": 59326,
            "type": "ground"
          },
          {
            "id": "023",
            "hitTimeMs": 62022,
            "type": "ground"
          },
          {
            "id": "024",
            "hitTimeMs": 65393,
            "type": "overhead"
          }
        ]
      },
      "normal": {
        "chartId": "roar-normal-v1",
        "audio": "roar.mp3",
        "durationMs": 70191,
        "difficulty": "normal",
        "judgementWindowMs": 150,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 2697,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 5393,
            "type": "overhead"
          },
          {
            "id": "003",
            "hitTimeMs": 8090,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 10787,
            "type": "ground"
          },
          {
            "id": "005",
            "hitTimeMs": 12135,
            "type": "ground"
          },
          {
            "id": "006",
            "hitTimeMs": 13483,
            "type": "overhead"
          },
          {
            "id": "007",
            "hitTimeMs": 16180,
            "type": "overhead"
          },
          {
            "id": "008",
            "hitTimeMs": 17528,
            "type": "overhead"
          },
          {
            "id": "009",
            "hitTimeMs": 18876,
            "type": "ground"
          },
          {
            "id": "010",
            "hitTimeMs": 21573,
            "type": "overhead"
          },
          {
            "id": "011",
            "hitTimeMs": 22921,
            "type": "ground"
          },
          {
            "id": "012",
            "hitTimeMs": 24270,
            "type": "overhead"
          },
          {
            "id": "013",
            "hitTimeMs": 26966,
            "type": "ground"
          },
          {
            "id": "014",
            "hitTimeMs": 29663,
            "type": "overhead"
          },
          {
            "id": "015",
            "hitTimeMs": 32360,
            "type": "overhead"
          },
          {
            "id": "016",
            "hitTimeMs": 35056,
            "type": "ground"
          },
          {
            "id": "017",
            "hitTimeMs": 37753,
            "type": "overhead"
          },
          {
            "id": "018",
            "hitTimeMs": 39101,
            "type": "ground"
          },
          {
            "id": "019",
            "hitTimeMs": 40449,
            "type": "overhead"
          },
          {
            "id": "020",
            "hitTimeMs": 41798,
            "type": "overhead"
          },
          {
            "id": "021",
            "hitTimeMs": 43146,
            "type": "ground"
          },
          {
            "id": "022",
            "hitTimeMs": 45843,
            "type": "overhead"
          },
          {
            "id": "023",
            "hitTimeMs": 48539,
            "type": "overhead"
          },
          {
            "id": "024",
            "hitTimeMs": 49888,
            "type": "overhead"
          },
          {
            "id": "025",
            "hitTimeMs": 51236,
            "type": "ground"
          },
          {
            "id": "026",
            "hitTimeMs": 53933,
            "type": "overhead"
          },
          {
            "id": "027",
            "hitTimeMs": 56629,
            "type": "overhead"
          },
          {
            "id": "028",
            "hitTimeMs": 57978,
            "type": "overhead"
          },
          {
            "id": "029",
            "hitTimeMs": 59326,
            "type": "ground"
          },
          {
            "id": "030",
            "hitTimeMs": 62022,
            "type": "overhead"
          },
          {
            "id": "031",
            "hitTimeMs": 64719,
            "type": "overhead"
          }
        ]
      },
      "hard": {
        "chartId": "roar-hard-v1",
        "audio": "roar.mp3",
        "durationMs": 70191,
        "difficulty": "hard",
        "judgementWindowMs": 100,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 2697,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 4719,
            "type": "ground"
          },
          {
            "id": "003",
            "hitTimeMs": 6067,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 8090,
            "type": "ground"
          },
          {
            "id": "005",
            "hitTimeMs": 9438,
            "type": "ground"
          },
          {
            "id": "006",
            "hitTimeMs": 10787,
            "type": "ground"
          },
          {
            "id": "007",
            "hitTimeMs": 12135,
            "type": "overhead"
          },
          {
            "id": "008",
            "hitTimeMs": 14157,
            "type": "ground"
          },
          {
            "id": "009",
            "hitTimeMs": 15506,
            "type": "overhead"
          },
          {
            "id": "010",
            "hitTimeMs": 16854,
            "type": "ground"
          },
          {
            "id": "011",
            "hitTimeMs": 18202,
            "type": "overhead"
          },
          {
            "id": "012",
            "hitTimeMs": 21573,
            "type": "ground"
          },
          {
            "id": "013",
            "hitTimeMs": 24270,
            "type": "overhead"
          },
          {
            "id": "014",
            "hitTimeMs": 26966,
            "type": "ground"
          },
          {
            "id": "015",
            "hitTimeMs": 28315,
            "type": "overhead"
          },
          {
            "id": "016",
            "hitTimeMs": 29663,
            "type": "overhead"
          },
          {
            "id": "017",
            "hitTimeMs": 32360,
            "type": "overhead"
          },
          {
            "id": "018",
            "hitTimeMs": 35056,
            "type": "ground"
          },
          {
            "id": "019",
            "hitTimeMs": 37753,
            "type": "ground"
          },
          {
            "id": "020",
            "hitTimeMs": 39101,
            "type": "ground"
          },
          {
            "id": "021",
            "hitTimeMs": 40449,
            "type": "overhead"
          },
          {
            "id": "022",
            "hitTimeMs": 41798,
            "type": "overhead"
          },
          {
            "id": "023",
            "hitTimeMs": 43146,
            "type": "ground"
          },
          {
            "id": "024",
            "hitTimeMs": 45843,
            "type": "ground"
          },
          {
            "id": "025",
            "hitTimeMs": 46517,
            "type": "overhead"
          },
          {
            "id": "026",
            "hitTimeMs": 48539,
            "type": "ground"
          },
          {
            "id": "027",
            "hitTimeMs": 50562,
            "type": "ground"
          },
          {
            "id": "028",
            "hitTimeMs": 52584,
            "type": "overhead"
          },
          {
            "id": "029",
            "hitTimeMs": 54607,
            "type": "ground"
          },
          {
            "id": "030",
            "hitTimeMs": 55955,
            "type": "overhead"
          },
          {
            "id": "031",
            "hitTimeMs": 57978,
            "type": "ground"
          },
          {
            "id": "032",
            "hitTimeMs": 59326,
            "type": "overhead"
          },
          {
            "id": "033",
            "hitTimeMs": 60674,
            "type": "overhead"
          },
          {
            "id": "034",
            "hitTimeMs": 62022,
            "type": "ground"
          },
          {
            "id": "035",
            "hitTimeMs": 63371,
            "type": "overhead"
          },
          {
            "id": "036",
            "hitTimeMs": 64719,
            "type": "overhead"
          },
          {
            "id": "037",
            "hitTimeMs": 67311,
            "type": "ground"
          }
        ]
      }
    }
  },
  {
    "id": "next-second",
    "title": "下一秒",
    "audio": "next-second.mp3",
    "durationMs": 86230,
    "bpm": 115,
    "charts": {
      "easy": {
        "chartId": "next-second-easy-v1",
        "audio": "next-second.mp3",
        "durationMs": 86230,
        "difficulty": "easy",
        "judgementWindowMs": 220,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 2609,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 4174,
            "type": "overhead"
          },
          {
            "id": "003",
            "hitTimeMs": 6261,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 8348,
            "type": "ground"
          },
          {
            "id": "005",
            "hitTimeMs": 9913,
            "type": "ground"
          },
          {
            "id": "006",
            "hitTimeMs": 11478,
            "type": "overhead"
          },
          {
            "id": "007",
            "hitTimeMs": 13565,
            "type": "ground"
          },
          {
            "id": "008",
            "hitTimeMs": 15652,
            "type": "overhead"
          },
          {
            "id": "009",
            "hitTimeMs": 17739,
            "type": "overhead"
          },
          {
            "id": "010",
            "hitTimeMs": 20348,
            "type": "ground"
          },
          {
            "id": "011",
            "hitTimeMs": 22435,
            "type": "ground"
          },
          {
            "id": "012",
            "hitTimeMs": 24522,
            "type": "overhead"
          },
          {
            "id": "013",
            "hitTimeMs": 26609,
            "type": "ground"
          },
          {
            "id": "014",
            "hitTimeMs": 28696,
            "type": "overhead"
          },
          {
            "id": "015",
            "hitTimeMs": 31304,
            "type": "overhead"
          },
          {
            "id": "016",
            "hitTimeMs": 33391,
            "type": "ground"
          },
          {
            "id": "017",
            "hitTimeMs": 36000,
            "type": "ground"
          },
          {
            "id": "018",
            "hitTimeMs": 38087,
            "type": "overhead"
          },
          {
            "id": "019",
            "hitTimeMs": 40696,
            "type": "ground"
          },
          {
            "id": "020",
            "hitTimeMs": 42783,
            "type": "overhead"
          },
          {
            "id": "021",
            "hitTimeMs": 44348,
            "type": "overhead"
          },
          {
            "id": "022",
            "hitTimeMs": 46435,
            "type": "ground"
          },
          {
            "id": "023",
            "hitTimeMs": 48522,
            "type": "ground"
          },
          {
            "id": "024",
            "hitTimeMs": 51130,
            "type": "overhead"
          },
          {
            "id": "025",
            "hitTimeMs": 53217,
            "type": "ground"
          },
          {
            "id": "026",
            "hitTimeMs": 55826,
            "type": "overhead"
          },
          {
            "id": "027",
            "hitTimeMs": 57913,
            "type": "overhead"
          },
          {
            "id": "028",
            "hitTimeMs": 60522,
            "type": "ground"
          },
          {
            "id": "029",
            "hitTimeMs": 62609,
            "type": "ground"
          },
          {
            "id": "030",
            "hitTimeMs": 64696,
            "type": "overhead"
          },
          {
            "id": "031",
            "hitTimeMs": 66783,
            "type": "ground"
          },
          {
            "id": "032",
            "hitTimeMs": 68870,
            "type": "overhead"
          },
          {
            "id": "033",
            "hitTimeMs": 70957,
            "type": "overhead"
          },
          {
            "id": "034",
            "hitTimeMs": 75130,
            "type": "ground"
          },
          {
            "id": "035",
            "hitTimeMs": 77217,
            "type": "overhead"
          },
          {
            "id": "036",
            "hitTimeMs": 79826,
            "type": "ground"
          },
          {
            "id": "037",
            "hitTimeMs": 81913,
            "type": "overhead"
          }
        ]
      },
      "normal": {
        "chartId": "next-second-normal-v1",
        "audio": "next-second.mp3",
        "durationMs": 86230,
        "difficulty": "normal",
        "judgementWindowMs": 150,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 2609,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 3652,
            "type": "ground"
          },
          {
            "id": "003",
            "hitTimeMs": 5739,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 7826,
            "type": "ground"
          },
          {
            "id": "005",
            "hitTimeMs": 9913,
            "type": "ground"
          },
          {
            "id": "006",
            "hitTimeMs": 10957,
            "type": "overhead"
          },
          {
            "id": "007",
            "hitTimeMs": 13043,
            "type": "overhead"
          },
          {
            "id": "008",
            "hitTimeMs": 15130,
            "type": "ground"
          },
          {
            "id": "009",
            "hitTimeMs": 16174,
            "type": "ground"
          },
          {
            "id": "010",
            "hitTimeMs": 18261,
            "type": "ground"
          },
          {
            "id": "011",
            "hitTimeMs": 19304,
            "type": "overhead"
          },
          {
            "id": "012",
            "hitTimeMs": 21391,
            "type": "ground"
          },
          {
            "id": "013",
            "hitTimeMs": 22435,
            "type": "ground"
          },
          {
            "id": "014",
            "hitTimeMs": 25565,
            "type": "overhead"
          },
          {
            "id": "015",
            "hitTimeMs": 27652,
            "type": "ground"
          },
          {
            "id": "016",
            "hitTimeMs": 28696,
            "type": "ground"
          },
          {
            "id": "017",
            "hitTimeMs": 30783,
            "type": "overhead"
          },
          {
            "id": "018",
            "hitTimeMs": 31826,
            "type": "overhead"
          },
          {
            "id": "019",
            "hitTimeMs": 33913,
            "type": "ground"
          },
          {
            "id": "020",
            "hitTimeMs": 36000,
            "type": "overhead"
          },
          {
            "id": "021",
            "hitTimeMs": 38087,
            "type": "overhead"
          },
          {
            "id": "022",
            "hitTimeMs": 40174,
            "type": "ground"
          },
          {
            "id": "023",
            "hitTimeMs": 41217,
            "type": "ground"
          },
          {
            "id": "024",
            "hitTimeMs": 42261,
            "type": "overhead"
          },
          {
            "id": "025",
            "hitTimeMs": 43304,
            "type": "ground"
          },
          {
            "id": "026",
            "hitTimeMs": 44348,
            "type": "overhead"
          },
          {
            "id": "027",
            "hitTimeMs": 46435,
            "type": "ground"
          },
          {
            "id": "028",
            "hitTimeMs": 48522,
            "type": "overhead"
          },
          {
            "id": "029",
            "hitTimeMs": 49973,
            "type": "overhead"
          },
          {
            "id": "030",
            "hitTimeMs": 51652,
            "type": "overhead"
          },
          {
            "id": "031",
            "hitTimeMs": 53217,
            "type": "ground"
          },
          {
            "id": "032",
            "hitTimeMs": 55826,
            "type": "ground"
          },
          {
            "id": "033",
            "hitTimeMs": 57584,
            "type": "overhead"
          },
          {
            "id": "034",
            "hitTimeMs": 58957,
            "type": "ground"
          },
          {
            "id": "035",
            "hitTimeMs": 61043,
            "type": "overhead"
          },
          {
            "id": "036",
            "hitTimeMs": 62087,
            "type": "ground"
          },
          {
            "id": "037",
            "hitTimeMs": 63130,
            "type": "overhead"
          },
          {
            "id": "038",
            "hitTimeMs": 65217,
            "type": "ground"
          },
          {
            "id": "039",
            "hitTimeMs": 68348,
            "type": "ground"
          },
          {
            "id": "040",
            "hitTimeMs": 69391,
            "type": "overhead"
          },
          {
            "id": "041",
            "hitTimeMs": 70435,
            "type": "overhead"
          },
          {
            "id": "042",
            "hitTimeMs": 71478,
            "type": "ground"
          },
          {
            "id": "043",
            "hitTimeMs": 74609,
            "type": "ground"
          },
          {
            "id": "044",
            "hitTimeMs": 75652,
            "type": "overhead"
          },
          {
            "id": "045",
            "hitTimeMs": 76696,
            "type": "overhead"
          },
          {
            "id": "046",
            "hitTimeMs": 77739,
            "type": "ground"
          },
          {
            "id": "047",
            "hitTimeMs": 79826,
            "type": "overhead"
          },
          {
            "id": "048",
            "hitTimeMs": 81913,
            "type": "overhead"
          },
          {
            "id": "049",
            "hitTimeMs": 83371,
            "type": "ground"
          }
        ]
      },
      "hard": {
        "chartId": "next-second-hard-v1",
        "audio": "next-second.mp3",
        "durationMs": 86230,
        "difficulty": "hard",
        "judgementWindowMs": 100,
        "obstacles": [
          {
            "id": "001",
            "hitTimeMs": 2609,
            "type": "ground"
          },
          {
            "id": "002",
            "hitTimeMs": 4174,
            "type": "ground"
          },
          {
            "id": "003",
            "hitTimeMs": 5217,
            "type": "overhead"
          },
          {
            "id": "004",
            "hitTimeMs": 7304,
            "type": "overhead"
          },
          {
            "id": "005",
            "hitTimeMs": 8870,
            "type": "ground"
          },
          {
            "id": "006",
            "hitTimeMs": 9913,
            "type": "overhead"
          },
          {
            "id": "007",
            "hitTimeMs": 11478,
            "type": "ground"
          },
          {
            "id": "008",
            "hitTimeMs": 13043,
            "type": "ground"
          },
          {
            "id": "009",
            "hitTimeMs": 14609,
            "type": "overhead"
          },
          {
            "id": "010",
            "hitTimeMs": 15652,
            "type": "overhead"
          },
          {
            "id": "011",
            "hitTimeMs": 16696,
            "type": "overhead"
          },
          {
            "id": "012",
            "hitTimeMs": 18261,
            "type": "ground"
          },
          {
            "id": "013",
            "hitTimeMs": 19304,
            "type": "overhead"
          },
          {
            "id": "014",
            "hitTimeMs": 20348,
            "type": "ground"
          },
          {
            "id": "015",
            "hitTimeMs": 21913,
            "type": "ground"
          },
          {
            "id": "016",
            "hitTimeMs": 23478,
            "type": "overhead"
          },
          {
            "id": "017",
            "hitTimeMs": 25565,
            "type": "overhead"
          },
          {
            "id": "018",
            "hitTimeMs": 26087,
            "type": "ground"
          },
          {
            "id": "019",
            "hitTimeMs": 27652,
            "type": "overhead"
          },
          {
            "id": "020",
            "hitTimeMs": 28696,
            "type": "ground"
          },
          {
            "id": "021",
            "hitTimeMs": 29739,
            "type": "overhead"
          },
          {
            "id": "022",
            "hitTimeMs": 30783,
            "type": "ground"
          },
          {
            "id": "023",
            "hitTimeMs": 31826,
            "type": "overhead"
          },
          {
            "id": "024",
            "hitTimeMs": 33913,
            "type": "overhead"
          },
          {
            "id": "025",
            "hitTimeMs": 34957,
            "type": "ground"
          },
          {
            "id": "026",
            "hitTimeMs": 36522,
            "type": "overhead"
          },
          {
            "id": "027",
            "hitTimeMs": 38087,
            "type": "ground"
          },
          {
            "id": "028",
            "hitTimeMs": 39652,
            "type": "ground"
          },
          {
            "id": "029",
            "hitTimeMs": 41217,
            "type": "overhead"
          },
          {
            "id": "030",
            "hitTimeMs": 42783,
            "type": "ground"
          },
          {
            "id": "031",
            "hitTimeMs": 43826,
            "type": "overhead"
          },
          {
            "id": "032",
            "hitTimeMs": 45391,
            "type": "ground"
          },
          {
            "id": "033",
            "hitTimeMs": 46435,
            "type": "overhead"
          },
          {
            "id": "034",
            "hitTimeMs": 48000,
            "type": "ground"
          },
          {
            "id": "035",
            "hitTimeMs": 49565,
            "type": "overhead"
          },
          {
            "id": "036",
            "hitTimeMs": 51130,
            "type": "ground"
          },
          {
            "id": "037",
            "hitTimeMs": 52696,
            "type": "ground"
          },
          {
            "id": "038",
            "hitTimeMs": 53739,
            "type": "overhead"
          },
          {
            "id": "039",
            "hitTimeMs": 55304,
            "type": "overhead"
          },
          {
            "id": "040",
            "hitTimeMs": 56348,
            "type": "ground"
          },
          {
            "id": "041",
            "hitTimeMs": 57391,
            "type": "overhead"
          },
          {
            "id": "042",
            "hitTimeMs": 58435,
            "type": "ground"
          },
          {
            "id": "043",
            "hitTimeMs": 59478,
            "type": "overhead"
          },
          {
            "id": "044",
            "hitTimeMs": 61565,
            "type": "overhead"
          },
          {
            "id": "045",
            "hitTimeMs": 62609,
            "type": "ground"
          },
          {
            "id": "046",
            "hitTimeMs": 64174,
            "type": "ground"
          },
          {
            "id": "047",
            "hitTimeMs": 65217,
            "type": "overhead"
          },
          {
            "id": "048",
            "hitTimeMs": 66783,
            "type": "overhead"
          },
          {
            "id": "049",
            "hitTimeMs": 68348,
            "type": "ground"
          },
          {
            "id": "050",
            "hitTimeMs": 69913,
            "type": "ground"
          },
          {
            "id": "051",
            "hitTimeMs": 70957,
            "type": "overhead"
          },
          {
            "id": "052",
            "hitTimeMs": 72000,
            "type": "overhead"
          },
          {
            "id": "053",
            "hitTimeMs": 74609,
            "type": "ground"
          },
          {
            "id": "054",
            "hitTimeMs": 75652,
            "type": "overhead"
          },
          {
            "id": "055",
            "hitTimeMs": 76696,
            "type": "overhead"
          },
          {
            "id": "056",
            "hitTimeMs": 78261,
            "type": "ground"
          },
          {
            "id": "057",
            "hitTimeMs": 79826,
            "type": "ground"
          },
          {
            "id": "058",
            "hitTimeMs": 80870,
            "type": "ground"
          },
          {
            "id": "059",
            "hitTimeMs": 81913,
            "type": "overhead"
          },
          {
            "id": "060",
            "hitTimeMs": 83371,
            "type": "ground"
          }
        ]
      }
    }
  }
];
  if (typeof module !== 'undefined') module.exports = { SONGS };
  else {
    root.MIHAYOU_SONGS = SONGS;
    root.DEMO_CHART = SONGS[0].charts.normal;
  }
})(typeof window === 'undefined' ? globalThis : window);
