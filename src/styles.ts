import styled from 'styled-components'
import type { AppTheme, AppThemeStyles } from './types'

export const PageWrapper = styled.div<{ theme: AppThemeStyles }>`
  background-color: ${(props) => props.theme.background};
  color: ${(props) => props.theme.text};
  min-height: 100vh;

  padding: 0 40px 0 40px;
  font-family: sans-serif;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition:
    background-color 0.3s ease,
    color 0.3s ease;
`

export const Title = styled.h2<{ theme: AppThemeStyles }>`
  color: ${(props) => props.theme.text};
  margin-bottom: 8px;
`

export const Subtitle = styled.h3<{ theme: AppThemeStyles }>`
  color: ${(props) => props.theme.text};
  font-weight: normal;
  opacity: 0.8;
`

export const SwitchLabel = styled.label<{ theme: AppThemeStyles }>`
  position: relative;
  display: inline-block;
  width: 56px;
  height: 30px;
  margin-top: 24px;
  cursor: pointer;
`

export const HiddenInput = styled.input<{ theme: AppThemeStyles }>`
  opacity: 0;
  width: 0;
  height: 0;
`

export const Slider = styled.span<{ theme: AppTheme }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${(props) => props.theme.sliderBg};
  border-radius: 34px;
  transition: background-color 0.3s ease;

  &::before {
    position: absolute;
    content: '${(props) => (props.theme.theme === 'dark' ? '🌙' : '☀️')}';
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;

    height: 26px;
    width: 26px;
    left: 4px;
    bottom: 4px;
    background-color: #ffffff;
    border-radius: 50%;

    transition:
      transform 0.3s ease,
      background-color 0.3s ease;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  }

  ${HiddenInput}:checked + & {
    background-color: ${(props) => props.theme.accent};
  }

  ${HiddenInput}:checked + &::before {
    transform: translateX(30px) rotate(360deg);
  }
`
