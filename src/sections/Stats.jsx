import { motion } from "framer-motion";
import CountUp from "../components/CountUp";

const stats = [
  { label: "Projects Built", value: 15, suffix: "+" },
  { label: "Technologies Used", value: 12, suffix: "+" },
  { label: "Years Learning", value: 4, suffix: "+" },
];

export default function Stats() {
  return (
    <section className="w-full py-20 px-6 md:px-12 bg-white relative border-t border-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="flex flex-col items-center md:items-start p-8 rounded-2xl bg-slate-50/50 border border-slate-100/50 relative group"
            >
              {/* Green bottom glow accent on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-200 group-hover:bg-[#00FA9A] transition-colors duration-300 rounded-b-2xl" />
              
              <span className="text-sm font-semibold text-slate-400 uppercase tracking-widest font-sans mb-2">
                {stat.label}
              </span>
              
              <span className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight flex items-baseline font-sans">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
