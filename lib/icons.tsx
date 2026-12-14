import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { palette } from './theme';
/**
 * FoodBridge mark: a woven basket with a marigold heart of food
 * above it. Also the refresh motif: the basket fills as fill goes
 * from 0 to 1 (items drop in while a refresh runs).
 */
export function BasketMark({ size = 44, fill = 0 }: { size?: number; fill?: number }) {
  const level = Math.min(1, Math.max(0, fill));
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 48 48">
        <Circle cx={24} cy={13} r={6} fill={palette.marigold} opacity={0.35 + level * 0.65} />
        <Path d="M14 20 L34 20 L31 38 A4 4 0 0 1 27 41 L21 41 A4 4 0 0 1 17 38 Z" fill={palette.forestSoft} stroke={palette.forest} strokeWidth={2.4} />
        <Path d="M12 20 L36 20" stroke={palette.forestDeep} strokeWidth={2.6} strokeLinecap="round" />
        <Rect x={19} y={25} width={10} height={3} rx={1.5} fill={palette.forest} opacity={0.45 + level * 0.55} />
        <Rect x={20} y={31} width={8} height={3} rx={1.5} fill={palette.marigoldDeep} opacity={0.45 + level * 0.55} />
      </Svg>
    </View>
  );
}
export const RadarMark = BasketMark;
export const SproutMark = BasketMark;
