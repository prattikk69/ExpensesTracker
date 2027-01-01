import {
  Baby, BriefcaseMedical, Bus, Coffee, Disc3, Droplet, Dumbbell, Gift, GraduationCap, House,
  Leaf, PawPrint, Plane, Shirt, ShoppingBasket, Smartphone, Tag, Utensils, Zap,
} from "lucide-react";

// categories come from the server; admins pick one of these icons for each
export const ICONS = {
  tag: Tag, leaf: Leaf, basket: ShoppingBasket, droplet: Droplet, zap: Zap, bus: Bus,
  health: BriefcaseMedical, disc: Disc3, education: GraduationCap, food: Utensils, coffee: Coffee,
  home: House, clothes: Shirt, phone: Smartphone, travel: Plane, gift: Gift, fitness: Dumbbell,
  baby: Baby, pet: PawPrint,
};

export const iconFor = (categories, name) =>
  ICONS[categories.find((c) => c.name === name)?.icon] ?? Tag;
