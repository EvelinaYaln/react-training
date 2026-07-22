import styled from 'styled-components'
import type { AppThemeStyles } from './types'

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
  margin-bottom: 32px;
`

export const AdaptiveButton = styled.button<{ theme: AppThemeStyles }>`
  width: 200px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  background-color: ${(props) => props.theme.primary || '#1a73e8'};
  color: ${(props) => props.theme.buttonText || '#ffffff'};

  box-shadow: 0 4px 12px
    ${(props) => props.theme.buttonShadow || 'rgba(0, 0, 0, 0.1)'};

  transition:
    background-color 0.3s ease,
    transform 0.2s ease,
    box-shadow 0.3s ease,
    color 0.3s ease;

  &:hover {
    background-color: ${(props) => props.theme.primaryHover || '#1557b0'};
    box-shadow: 0 6px 20px
      ${(props) => props.theme.buttonShadow || 'rgba(0, 0, 0, 0.15)'};
    transform: translateY(-1px);
  }

  &:active {
    transform: translateY(1px);
    box-shadow: 0 2px 8px
      ${(props) => props.theme.buttonShadow || 'rgba(0, 0, 0, 0.1)'};
  }

  &:focus-visible {
    outline: 2px solid ${(props) => props.theme.accent || '#304ffe'};
    outline-offset: 2px;
  }
`
export const ControlsPanelWrapper = styled.div<{ theme: AppThemeStyles }>`
  display: flex;
  gap: 16px;
`
