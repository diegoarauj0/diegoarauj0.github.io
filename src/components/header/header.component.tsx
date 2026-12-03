import * as S from './header.styled';

interface InterfaceHeaderProps {
  handle: string;
}

const NAVIGATION_ITEMS = [
  { href: '#conhecimentos', label: '01.Conhecimentos' },
  { href: '#redes', label: '02.Redes' },
  { href: '#projetos', label: '03.Projetos' },
] as const;

export function HeaderComponent({ handle }: InterfaceHeaderProps) {
  return (
    <S.HeaderBar>
      <S.HeaderInner>
        <S.BrandLink href="#topo">
          <span>~/{handle}</span>
          <S.CursorBlock aria-hidden="true" />
        </S.BrandLink>

        <S.NavList aria-label="Navegação principal">
          {NAVIGATION_ITEMS.map((item) => (
            <S.NavLink key={item.href} href={item.href}>
              {item.label}
            </S.NavLink>
          ))}
        </S.NavList>
      </S.HeaderInner>
    </S.HeaderBar>
  );
}
