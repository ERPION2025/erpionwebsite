import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cog, Wrench, Bolt, Settings, Factory, Hammer,
  Boxes, Package, Truck, Warehouse, Container, BarChart3,
  ShoppingCart, FileText, ClipboardCheck, Receipt, CreditCard, HandCoins,
  Calculator, Coins, PiggyBank, Landmark, BadgeIndianRupee, BookOpen,
  Users, UserPlus, Heart, Award, GraduationCap, Briefcase,
  MapPin, Plane, Route, Navigation as NavIcon, Compass,
  Activity, Bell, AlertTriangle, GaugeCircle, Eye, ShieldCheck,
  Headphones, MessageCircle, RefreshCw, Mail, ThumbsUp, LifeBuoy,
} from "lucide-react";
import { useCategory } from "../context/CategoryContext";

// Icon palette per module
const ICONS_BY_MODULE = {
  manufacturing: [Cog, Wrench, Bolt, Settings, Factory, Hammer, Cog, Wrench],
  scm:           [Boxes, Package, Truck, Warehouse, Container, BarChart3, Boxes, Package],
  p2p:           [ShoppingCart, FileText, ClipboardCheck, Receipt, CreditCard, HandCoins, ShoppingCart, FileText],
  accounts:      [Calculator, Coins, PiggyBank, Landmark, BadgeIndianRupee, BookOpen, Calculator, Coins],
  hr:            [Users, UserPlus, Heart, Award, GraduationCap, Briefcase, Users, UserPlus],
  logistics:     [Truck, MapPin, Plane, Route, NavIcon, Compass, Truck, MapPin],
  operations:    [Activity, Bell, AlertTriangle, GaugeCircle, Eye, ShieldCheck, Activity, Bell],
  "after-sales": [Headphones, MessageCircle, RefreshCw, Mail, ThumbsUp, LifeBuoy, Headphones, MessageCircle],
};

// Pre-defined positions (percentage-based) so icons are spread but stable per render
const POSITIONS = [
  { x: "6%",  y: "12%", size: 88, rot: -12, dur: 14, dly: 0 },
  { x: "88%", y: "8%",  size: 64, rot: 18,  dur: 17, dly: 0.4 },
  { x: "12%", y: "68%", size: 110, rot: 6,  dur: 19, dly: 0.8 },
  { x: "82%", y: "78%", size: 92, rot: -22, dur: 16, dly: 1.2 },
  { x: "48%", y: "92%", size: 70, rot: 14,  dur: 15, dly: 0.6 },
  { x: "92%", y: "44%", size: 80, rot: -8,  dur: 18, dly: 0.2 },
  { x: "3%",  y: "40%", size: 72, rot: 20,  dur: 20, dly: 1.4 },
  { x: "50%", y: "20%", size: 56, rot: -16, dur: 13, dly: 1.0 },
];

export default function FloatingModuleIcons() {
  const { active } = useCategory();
  const id = active?.id || "manufacturing";
  const icons = ICONS_BY_MODULE[id] || ICONS_BY_MODULE.manufacturing;
  const accent = active?.accent || "#c47e51";

  // pair icons with positions
  const items = useMemo(
    () => POSITIONS.map((p, i) => ({ ...p, Icon: icons[i % icons.length] })),
    [icons]
  );

  return (
    <div
      data-testid="floating-module-icons"
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          {items.map((p, i) => {
            const Icon = p.Icon;
            return (
              <motion.div
                key={`${id}-${i}`}
                style={{
                  position: "absolute",
                  left: p.x,
                  top: p.y,
                  color: accent,
                  opacity: 0.10,
                }}
                initial={{ rotate: p.rot, scale: 0.85, y: 0 }}
                animate={{
                  rotate: [p.rot, p.rot + 14, p.rot - 6, p.rot],
                  y: [0, -22, 14, 0],
                  x: [0, 12, -8, 0],
                  scale: [0.85, 1, 0.92, 0.85],
                }}
                transition={{
                  duration: p.dur,
                  delay: p.dly,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Icon size={p.size} strokeWidth={1.4} />
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
