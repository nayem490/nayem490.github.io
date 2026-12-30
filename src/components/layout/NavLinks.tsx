import { navigation } from "../../data/navigation";

export function NavLinks({ active, onSelect }: { active: string; onSelect?: () => void }) {
  return (
    <ul className="flex flex-col lg:flex-row lg:gap-6">
      {navigation.map(({ id, label }) => (
        <li key={id}>
          <a className="nav-link" href={`#${id}`} onClick={onSelect} aria-current={active === id ? "true" : undefined}>
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
