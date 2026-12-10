import type { LessonData } from '../types/curriculum';
import { TRACK0_STARTER_LESSONS } from './lessons/track0Starter';
import { TRACK1_LESSONS } from './lessons/track1';
import { TRACK2_LESSONS } from './lessons/track2';
import { OODP_TRACK3_LESSONS } from './lessons/oodpTrack3';
import { OODP_TRACK4_LESSONS } from './lessons/oodpTrack4';
import { DSA_TRACK5_LESSONS } from './lessons/dsaTrack5';
import { DAA_TRACK6_LESSONS } from './lessons/daaTrack6';
import { PYTHON_TRACK_LESSONS } from './lessons/pythonTrack';
import { PYTHON_APP_TRACK8_LESSONS } from './lessons/pythonAppTrack8';
import { PYTHON_COMPLETE_TRACK9_LESSONS } from './lessons/pythonCompleteTrack9';
import { OS_TRACK10_LESSONS } from './lessons/osTrack10';
import { DATA_SCIENCE_TRACK11_LESSONS } from './lessons/dataScienceTrack11';
import { DBMS_TRACK12_LESSONS } from './lessons/dbmsTrack12';
import { ML_TRACK13_LESSONS } from './lessons/mlTrack13';
import { PYTHON_MASTERY_TRACK14_LESSONS } from './lessons/pythonMasteryTrack14';

export const PHASE1_LESSONS: LessonData[] = [
  ...TRACK0_STARTER_LESSONS,
  ...TRACK1_LESSONS,
  ...TRACK2_LESSONS,
  ...OODP_TRACK3_LESSONS,
  ...OODP_TRACK4_LESSONS,
  ...DSA_TRACK5_LESSONS,
  ...DAA_TRACK6_LESSONS,
  ...OS_TRACK10_LESSONS,
  ...PYTHON_TRACK_LESSONS,
  ...PYTHON_APP_TRACK8_LESSONS,
  ...PYTHON_COMPLETE_TRACK9_LESSONS,
  ...DATA_SCIENCE_TRACK11_LESSONS,
  ...DBMS_TRACK12_LESSONS,
  ...ML_TRACK13_LESSONS,
  ...PYTHON_MASTERY_TRACK14_LESSONS,
];
