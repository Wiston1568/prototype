import { useState } from 'react'
import {
  Cpu,
  CircuitBoard,
  Terminal,
  Bot,
  SheildCheck,
  Menu,
  X,
  Checkcircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

const TRACKS = [
  {
    ID:'coding',
    badge:'01 // LOGIC',
    title: 'Coding & Control Flow',
    icon: Cpu,
    summary: 'Write clean logic that reads inputs, makes decisions, and drives real-world actuators.',
    topics: [
      'Variables, conditionals, and state machines',
      'Loops, timing intervals, and non-blocking code',
      'sensor threshold calibration & serial debugging',
      'python & C++ microcontroller fundamentals'
    ],
    snippet: `//sensor threshold loop
    void loop();
    int dist = readUltrasonic();
    if (dist < 15) {
      motors.stop();
      led.pulse(CRIMSON);
  } else {
    motors.foward(180);
    }
    
    }
  }
]