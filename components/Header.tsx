interface HeaderProps {
  title?: string;
}

export function Header({ title = "Property Listings" }: HeaderProps) {
  return (
    <header>
      <h1>{title}</h1>
    </header>
  );
}
