import {
  LuArrowUpDown,
  LuChartColumnBig,
  LuChevronLeft,
  LuEye,
  LuFileText,
  LuFuel,
  LuHistory,
  LuImages,
  LuLayoutGrid,
  LuListFilter,
  LuLogOut,
  LuMoon,
  LuPackage,
  LuPencil,
  LuPlus,
  LuSearch,
  LuShieldCheck,
  LuSun,
  LuTruck,
  LuUser,
  LuUsers,
} from "react-icons/lu";

const iconMap = {
  truck: LuTruck,
  chart: LuChartColumnBig,
  users: LuUsers,
  user: LuUser,
  shield: LuShieldCheck,
  sun: LuSun,
  moon: LuMoon,
  search: LuSearch,
  plus: LuPlus,
  filter: LuListFilter,
  sort: LuArrowUpDown,
  back: LuChevronLeft,
  logout: LuLogOut,
  overview: LuLayoutGrid,
  document: LuFileText,
  gallery: LuImages,
  timeline: LuHistory,
  kit: LuPackage,
  fuel: LuFuel,
  edit: LuPencil,
  eye: LuEye,
};

export function Icon({ name, className }) {
  const Component = iconMap[name];

  if (!Component) {
    return null;
  }

  return <Component className={className} aria-hidden="true" focusable="false" />;
}
