declare module 'react-liquid-gauge' {
  import * as React from 'react';

  export interface LiquidFillGaugeProps extends React.SVGProps<SVGSVGElement> {
    value: number;
    width?: number;
    height?: number;
    id?: string;
    percent?: string;
    textSize?: number;
    textOffsetX?: number;
    textOffsetY?: number;
    textRenderer?: (props: { value: number; width: number; height: number; textSize: number; percent: string; }) => JSX.Element;
    riseAnimation?: boolean;
    riseAnimationTime?: number;
    waveAnimation?: boolean;
    waveAnimationTime?: number;
    waveAnimationEasing?: string;
    waveFrequency?: number;
    waveAmplitude?: number;
    circleStyle?: React.CSSProperties;
    waveStyle?: React.CSSProperties;
    textStyle?: React.CSSProperties;
    waveTextStyle?: React.CSSProperties;
    gradient?: boolean;
    gradientStops?: Array<{ key: string; stopColor: string; stopOpacity: number; offset: string }>;
  }

  export const LiquidFillGauge: React.FC<LiquidFillGaugeProps>;

  export default LiquidFillGauge;
}