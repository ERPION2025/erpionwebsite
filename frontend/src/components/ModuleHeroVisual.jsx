import { motion, AnimatePresence } from "framer-motion";
import {
  Cog, Wrench, Bolt, Factory,
  Boxes, Truck, Package, Warehouse,
  ShoppingCart, FileText, Receipt, CreditCard,
  Calculator, Coins, BadgeIndianRupee, BookOpen,
  Users, UserPlus, Award, GraduationCap,
  MapPin, Route, Plane, Navigation as NavIcon,
  Activity, GaugeCircle, ShieldCheck, Bell,
  Headphones, MessageCircle, RefreshCw, ThumbsUp,
} from "lucide-react";
import { useCategory } from "../context/CategoryContext";

const SETS = {
  manufacturing: [
    { Icon: Cog, label: "Production", big: true },
    { Icon: Wrench, label: "Maintenance" },
    { Icon: Bolt, label: "BOM / MRP" },
    { Icon: Factory, label: "Shop Floor" },
  ],
  scm: [
    { Icon: Boxes, label: "Inventory", big: true },
    { Icon: Truck, label: "Distribution" },
    { Icon: Package, label: "Demand" },
    { Icon: Warehouse, label: "Warehouse" },
  ],
  p2p: [
    { Icon: ShoppingCart, label: "Sourcing", big: true },
    { Icon: FileText, label: "PO / GRN" },
    { Icon: Receipt, label: "3-Way Match" },
    { Icon: CreditCard, label: "Payments" },
  ],
  accounts: [
    { Icon: Calculator, label: "GL / AP / AR", big: true },
    { Icon: Coins, label: "Cashflow" },
    { Icon: BadgeIndianRupee, label: "Tax / GST" },
    { Icon: BookOpen, label: "Reporting" },
  ],
  hr: [
    { Icon: Users, label: "Workforce", big: true },
    { Icon: UserPlus, label: "Hiring" },
    { Icon: Award, label: "Performance" },
    { Icon: GraduationCap, label: "Learning" },
  ],
  logistics: [
    { Icon: Route, label: "Routes", big: true },
    { Icon: Truck, label: "Fleet" },
    { Icon: MapPin, label: "Last-mile" },
    { Icon: NavIcon, label: "Tracking" },
  ],
  operations: [
    { Icon: GaugeCircle, label: "KPIs", big: true },
    { Icon: Activity, label: "SLA" },
    { Icon: ShieldCheck, label: "Compliance" },
    { Icon: Bell, label: "Alerts" },
  ],
  "after-sales": [
    { Icon: Headphones, label: "Support", big: true },
    { Icon: MessageCircle, label: "Tickets" },
    { Icon: RefreshCw, label: "Returns / RMA" },
    { Icon: ThumbsUp, label: "Renewals" },
  ],
};

export default function ModuleHeroVisual() {
  const { active } = useCategory();
  const set = SETS[active.id] || SETS.manufacturing;
  const accent = active.accent;

  return (
    <div className="relative w-full max-w-[560px] mx-auto" data-testid="module-hero-visual">
      <div
        className="absolute -inset-8 rounded-[1.5rem] blur-3xl opacity-40 pointer-events-none"
        style={{ backgroundColor: `${accent}33` }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.5 }}
          className="relative grid grid-cols-3 gap-4"
        >
          {/* Big tile */}
          <motion.div
            className="col-span-2 row-span-2 paper-card p-7 flex flex-col justify-between"
            style={{ minHeight: 280 }}
            animate={{ rotate: [0, 0.3, 0, -0.3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tight text-[10px] tracking-widest text-ink-soft">
                {active.code}
              </span>
              <span
                className="font-mono-tight text-[10px] tracking-widest"
                style={{ color: accent }}
              >
                ● ACTIVE
              </span>
            </div>
            <div className="flex flex-col items-start">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                style={{ color: accent }}
                className="mb-3"
              >
                {(() => {
                  const Big = set[0].Icon;
                  return <Big size={120} strokeWidth={1.2} />;
                })()}
              </motion.div>
              <div className="font-display font-black text-3xl tracking-tight text-ink">
                {set[0].label}
              </div>
            </div>
          </motion.div>

          {/* Three smaller tiles */}
          {set.slice(1, 4).map((s, i) => {
            const Icon = s.Icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="paper-card p-4 flex flex-col justify-between"
                style={{ minHeight: 90 }}
              >
                <Icon size={32} strokeWidth={1.5} style={{ color: accent }} />
                <div className="font-mono-tight text-[10px] tracking-widest text-ink-soft mt-2">
                  {s.label}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
