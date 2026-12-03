import type { ReactNode } from 'react';
import * as S from './retroWindow.styled';

interface InterfaceRetroWindowProps {
  id?: string;
  title: string;
  rightLabel?: string;
  $accent?: 'primary' | 'secondary';
  children: ReactNode;
}

export function RetroWindowComponent({
  id,
  title,
  rightLabel,
  $accent = 'primary',
  children,
}: InterfaceRetroWindowProps) {
  return (
    <S.WindowSection id={id} $accent={$accent}>
      <S.TitleBar $accent={$accent}>
        <S.TitleGroup>
          <S.PixelGlyphs aria-hidden="true">
            <span />
            <span />
            <span />
          </S.PixelGlyphs>
          <S.TitleHeading>{title}</S.TitleHeading>
        </S.TitleGroup>
        {rightLabel ? <S.RightLabel>{rightLabel}</S.RightLabel> : null}
      </S.TitleBar>
      <S.WindowBody>{children}</S.WindowBody>
    </S.WindowSection>
  );
}
