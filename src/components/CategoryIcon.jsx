import { createElement } from "react";
import { iconFor } from "../utils/categories";

export default function CategoryIcon({ categories, name, size }) {
  return createElement(iconFor(categories, name), { size });
}
