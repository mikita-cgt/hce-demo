import {Dimensions} from 'react-native';

const {width} = Dimensions.get('window');

export const SLIDE_CONSTANTS = {
  BUTTON_WIDTH: width - 40,
  SLIDE_SIZE: 60,
  FINAL_VALUE: width - 40 - 60 - 10,
} as const;
