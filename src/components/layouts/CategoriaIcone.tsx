import {
  Wrench, Zap, Laptop, Hammer, Car, Palette, Code, Scale,
  Refrigerator, DoorClosed, Paintbrush, Briefcase, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Wrench, Zap, Laptop, Hammer, Car, Palette, Code, Scale,
  Refrigerator, DoorClosed, Paintbrush, Briefcase,
};

export function CategoriaIcone({ nome, className }: { nome: string; className?: string }) {
  const Icon = map[nome] ?? Wrench;
  return <Icon className={className} />;
}
