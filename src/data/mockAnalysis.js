export const mockAnalyses = [
  {
    id: '1',
    videoName: 'Practice Session - Court 1',
    thumbnail: null,
    dateAnalyzed: '2024-12-10T14:30:00',
    duration: '1h 23m',
    durationMinutes: 83,
    overallScore: 78,
    totalShots: 247,
    playerOverview: {
      matchDuration: '1h 23m',
      totalShots: 247,
      overallScore: 78
    },
    strokes: {
      forehand: {
        count: 89,
        accuracy: 76,
        avgSpeed: 72,
        topSpeed: 94,
        spinRate: 2400,
        winnerPercent: 12,
        errorPercent: 8
      },
      backhand: {
        count: 67,
        accuracy: 71,
        avgSpeed: 65,
        topSpeed: 82,
        spinRate: 2100,
        winnerPercent: 9,
        errorPercent: 11
      },
      serve: {
        count: 46,
        firstServePercent: 62,
        secondServePercent: 89,
        aces: 4,
        doubleFaults: 2,
        avgSpeed: 108,
        topSpeed: 121,
        placement: {
          wide: 35,
          body: 25,
          t: 40
        }
      },
      volley: {
        count: 23,
        successRate: 78,
        netApproaches: 31
      }
    },
    movement: {
      distanceCovered: 2.4,
      avgRecoveryTime: 1.2,
      splitStepConsistency: 87,
      courtCoverage: {
        forehandSide: 45,
        backhandSide: 35,
        net: 15,
        baseline: 5
      }
    },
    rally: {
      avgRallyLength: 4.2,
      longestRally: 23,
      pointsWonShort: 54,
      pointsWonLong: 67
    },
    insights: [
      'Your forehand crosscourt is your strongest weapon - 84% success rate',
      'Consider adding more topspin to your backhand - current spin rate is below tour average',
      'Excellent first serve placement to the T - keep exploiting this pattern',
      'Your movement to the backhand side could be improved - 0.3s slower recovery'
    ],
    performanceHistory: [
      { date: '12/03', score: 72 },
      { date: '12/05', score: 75 },
      { date: '12/07', score: 74 },
      { date: '12/09', score: 76 },
      { date: '12/10', score: 78 }
    ]
  },
  {
    id: '2',
    videoName: 'Morning Drill Session',
    thumbnail: null,
    dateAnalyzed: '2024-12-08T10:15:00',
    duration: '45m',
    durationMinutes: 45,
    overallScore: 82,
    totalShots: 156,
    playerOverview: {
      matchDuration: '45m',
      totalShots: 156,
      overallScore: 82
    },
    strokes: {
      forehand: {
        count: 62,
        accuracy: 81,
        avgSpeed: 74,
        topSpeed: 96,
        spinRate: 2600,
        winnerPercent: 15,
        errorPercent: 6
      },
      backhand: {
        count: 48,
        accuracy: 75,
        avgSpeed: 68,
        topSpeed: 85,
        spinRate: 2300,
        winnerPercent: 11,
        errorPercent: 9
      },
      serve: {
        count: 32,
        firstServePercent: 68,
        secondServePercent: 92,
        aces: 3,
        doubleFaults: 1,
        avgSpeed: 110,
        topSpeed: 124,
        placement: {
          wide: 38,
          body: 22,
          t: 40
        }
      },
      volley: {
        count: 14,
        successRate: 86,
        netApproaches: 18
      }
    },
    movement: {
      distanceCovered: 1.8,
      avgRecoveryTime: 1.1,
      splitStepConsistency: 89,
      courtCoverage: {
        forehandSide: 48,
        backhandSide: 32,
        net: 12,
        baseline: 8
      }
    },
    rally: {
      avgRallyLength: 5.1,
      longestRally: 19,
      pointsWonShort: 58,
      pointsWonLong: 71
    },
    insights: [
      'Outstanding improvement in first serve percentage - up 6% from last session',
      'Your net game is showing great progress - 86% success rate',
      'Backhand topspin improved significantly - keep up the good work',
      'Excellent split step consistency - foundation for better court coverage'
    ],
    performanceHistory: [
      { date: '12/01', score: 76 },
      { date: '12/03', score: 78 },
      { date: '12/05', score: 79 },
      { date: '12/07', score: 80 },
      { date: '12/08', score: 82 }
    ]
  },
  {
    id: '3',
    videoName: 'Match Play - Singles',
    thumbnail: null,
    dateAnalyzed: '2024-12-05T16:45:00',
    duration: '2h 15m',
    durationMinutes: 135,
    overallScore: 74,
    totalShots: 398,
    playerOverview: {
      matchDuration: '2h 15m',
      totalShots: 398,
      overallScore: 74
    },
    strokes: {
      forehand: {
        count: 142,
        accuracy: 73,
        avgSpeed: 70,
        topSpeed: 92,
        spinRate: 2300,
        winnerPercent: 10,
        errorPercent: 10
      },
      backhand: {
        count: 108,
        accuracy: 69,
        avgSpeed: 64,
        topSpeed: 80,
        spinRate: 2000,
        winnerPercent: 7,
        errorPercent: 13
      },
      serve: {
        count: 84,
        firstServePercent: 59,
        secondServePercent: 87,
        aces: 6,
        doubleFaults: 4,
        avgSpeed: 106,
        topSpeed: 119,
        placement: {
          wide: 33,
          body: 28,
          t: 39
        }
      },
      volley: {
        count: 38,
        successRate: 74,
        netApproaches: 52
      }
    },
    movement: {
      distanceCovered: 4.2,
      avgRecoveryTime: 1.3,
      splitStepConsistency: 85,
      courtCoverage: {
        forehandSide: 44,
        backhandSide: 38,
        net: 14,
        baseline: 4
      }
    },
    rally: {
      avgRallyLength: 6.8,
      longestRally: 31,
      pointsWonShort: 48,
      pointsWonLong: 64
    },
    insights: [
      'Match pressure affected first serve percentage - work on consistency under pressure',
      'Strong performance in long rallies - excellent endurance',
      'Backhand errors increased in third set - focus on late-match consistency',
      'Good variety in serve placement - opponent struggled to read your patterns'
    ],
    performanceHistory: [
      { date: '11/28', score: 71 },
      { date: '11/30', score: 72 },
      { date: '12/02', score: 73 },
      { date: '12/04', score: 73 },
      { date: '12/05', score: 74 }
    ]
  }
];
